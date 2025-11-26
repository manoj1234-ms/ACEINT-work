# Interview Portal — Complete Schema & API Reference

This document consolidates everything you need to move the Interview Portal frontend (current React app) to a well-designed backend: schema designs (MongoDB + Postgres), field-by-field typing and validation recommendations, indexes and performance notes, an API contract (endpoints + payloads), migration guidance from existing localStorage data, and example model files + sample requests.

Use this document as the single source of truth for backend implementation and frontend integration.

---

## 1. Domain Model Summary

Primary entities:

- Experience — a submitted interview experience (rounds, feedback, metadata).
- Company — canonical company list used by the frontend (slug, logo, name).
- (Optional) User — if you later add authentication or attribution for submitters.

Key data behaviours captured by the frontend:

- Nested `roundDetails` per experience (structured per-round info).
- `feedbackDetails` object with result, tips, rating, salaryRange.
- `companySlug` used for routing and filtering: `/experiences/:companySlug`.
- Experiences are currently persisted in `localStorage` and must be migrated to server.

---

## 2. Field-by-field mapping and recommended types

Common fields (recommended types & notes):

- `id`: MongoDB `ObjectId` or Postgres `UUID` (primary key).
- `name`: string — submitter name, default 'Anonymous' if omitted.
- `email`: string — optional; treat as PII (encrypt/limit exposure if needed).
- `company`: string — denormalized human-readable name.
- `companyRef` / `companyId`: ObjectId / UUID — optional normalized reference to `companies` collection/table.
- `companySlug`: string — required; URL-safe lowercased slug (indexed).
- `role`: string — job title.
- `difficulty`: enum/string — e.g., 'Easy' | 'Medium' | 'Hard' (enum recommended).
- `rounds`: integer — number of rounds.
- `problems`: integer — count of problems encountered.
- `roundDetails`: nested object or array — details for each round: { roundIndex, title, type, mode, difficulty, durationMinutes, summary }.
- `feedbackDetails`: nested object — { result, salaryRange, experienceRating, preparationTips, generalAdvice }.
- `mode`: enum/string — e.g., 'Remote', 'Onsite', 'Phone', 'Hybrid'.
- `result`: enum/string — e.g., 'Selected', 'Rejected', 'Pending', 'Interviewing'.
- `summary`: text — short summary or excerpt; marked for text search.
- `timeline`: string | date — simple string (e.g., '2024-02') or Date for precise timing.
- `applySource`: string — where they applied from (LinkedIn, referral, etc.).
- `tags`: array of strings — optional skills/tags.
- `attachments`: array of strings — optional URLs to images/docs.
- `liked`, `saved`: boolean flags for frontend features.
- `views`: integer — optional view count.
- `createdAt`, `updatedAt`: timestamps — auto-managed by DB/ORM.

Validation notes:

- `companySlug`: validate with regex /^[a-z0-9-]+$/; lowercasing applied at creation.
- `email`: simple email regex or use a library for stronger validation.
- `experienceRating`: integer 1–5.
- `difficulty`, `mode`, `result`: prefer enums to avoid inconsistent values.
- `attachments` URLs: basic URL validation when provided.

---

## 3. Mongoose (MongoDB) Schema — recommended implementation

Create `backend/models/Experience.js` with the following shape. This model is flexible for nested structures and fast to iterate for read-heavy UI.

```js
const mongoose = require("mongoose");

const RoundSchema = new mongoose.Schema(
  {
    roundIndex: { type: Number, required: true },
    title: { type: String },
    type: { type: String },
    mode: { type: String },
    difficulty: { type: String, enum: ["Easy", "Medium", "Hard"] },
    durationMinutes: { type: Number },
    summary: { type: String },
  },
  { _id: false }
);

const ExperienceSchema = new mongoose.Schema(
  {
    name: { type: String, default: "Anonymous", trim: true },
    email: { type: String, trim: true, lowercase: true },
    company: { type: String, required: true, index: true },
    companyRef: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    companySlug: { type: String, required: true, index: true },
    role: { type: String, trim: true },
    difficulty: {
      type: String,
      enum: ["Easy", "Medium", "Hard"],
      default: "Medium",
    },
    rounds: { type: Number, default: 1 },
    problems: { type: Number, default: 0 },
    // store round details as an ordered array — easier for frontend and queries
    roundDetails: { type: [RoundSchema], default: [] },
    feedbackDetails: {
      result: {
        type: String,
        enum: ["Selected", "Rejected", "Pending", "Interviewing"],
        default: "Pending",
      },
      salaryRange: { type: String, default: "N/A" },
      experienceRating: { type: Number, min: 1, max: 5 },
      preparationTips: { type: String },
      generalAdvice: { type: String },
    },
    mode: {
      type: String,
      enum: ["Remote", "Onsite", "Phone", "Hybrid"],
      default: "Remote",
    },
    summary: { type: String },
    timeline: { type: String },
    applySource: { type: String },
    liked: { type: Boolean, default: false },
    saved: { type: Boolean, default: false },
    tags: { type: [String], default: [] },
    attachments: { type: [String], default: [] },
    views: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

// Useful Indexes
ExperienceSchema.index({ companySlug: 1 });
ExperienceSchema.index({ company: 1, createdAt: -1 });
// Text index for search
ExperienceSchema.index({
  summary: "text",
  "feedbackDetails.generalAdvice": "text",
  "roundDetails.summary": "text",
});

module.exports = mongoose.model("Experience", ExperienceSchema);
```

Company model (`backend/models/Company.js`):

```js
const mongoose = require("mongoose");

const CompanySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    logo: { type: String },
    type: { type: String },
    experiencesCount: { type: Number, default: 0 },
    website: { type: String },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Company", CompanySchema);
```

Notes:

- Use arrays for `roundDetails` so ordering is preserved for rendering (round 1, 2, ...).
- Keep `company` (name) denormalized on `Experience` for faster reads, but keep `companyRef` if you want to maintain integrity and count references.

---

## 4. Postgres (SQL) Schema — recommended DDL

If you prefer relational storage, store nested fields as `JSONB` and index appropriately.

Example DDL (Postgres):

```sql
-- Companies
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  logo TEXT,
  type TEXT,
  experiences_count INTEGER DEFAULT 0,
  website TEXT,
  tags TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Experiences
CREATE TABLE experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT DEFAULT 'Anonymous',
  email TEXT,
  company_id UUID REFERENCES companies(id),
  company_name TEXT NOT NULL,
  company_slug TEXT NOT NULL,
  role TEXT,
  difficulty TEXT CHECK (difficulty IN ('Easy','Medium','Hard')),
  rounds INTEGER DEFAULT 1,
  problems INTEGER DEFAULT 0,
  round_details JSONB DEFAULT '[]',
  feedback_details JSONB DEFAULT '{}',
  mode TEXT,
  result TEXT,
  summary TEXT,
  timeline TEXT,
  apply_source TEXT,
  liked BOOLEAN DEFAULT false,
  saved BOOLEAN DEFAULT false,
  tags TEXT[] DEFAULT '{}',
  attachments TEXT[] DEFAULT '{}',
  views INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Indexes
CREATE INDEX idx_experiences_company_slug ON experiences(company_slug);
CREATE INDEX idx_experiences_created_at ON experiences(created_at DESC);
-- GIN index for JSONB queries and fulltext (optional)
CREATE INDEX idx_experiences_rounds_feedback_gin ON experiences USING gin (round_details jsonb_path_ops);
CREATE INDEX idx_experiences_summary_tsv ON experiences USING GIN (to_tsvector('english', coalesce(summary,'') || ' ' || coalesce((feedback_details->>'generalAdvice'),'')));
```

Notes:

- `round_details` as JSONB: store an array of round objects. Query with `jsonb_array_elements` or path operators.
- Keep `company_name` denormalized for fast display; `company_id` used for joins and aggregation.

---

## 5. API Contract (suggested endpoints)

Base path: `/api`

1. GET /api/experiences

- Description: list experiences, supports filtering, pagination, sorting.
- Query params:
  - `companySlug` — optional, filter by company slug
  - `page`, `limit` — pagination
  - `sort` — e.g., `latest`, `popular`
- Response: `{ data: [experience], meta: { page, limit, total } }`

2. POST /api/experiences

- Description: create a new experience
- Body: full experience payload (fields described above). `companySlug` required.
- Response: `201` with created experience object (including `id` and `createdAt`).

3. GET /api/experiences/:id

- Description: get single experience
- Response: experience object (with `roundDetails` and `feedbackDetails`).

4. PATCH /api/experiences/:id

- Description: partial update (e.g., toggle liked/saved, or update fields)
- Body: partial fields to update
- Response: updated experience.

5. DELETE /api/experiences/:id

- Admin-only: delete an experience.

6. GET /api/companies

- Returns canonical list of companies, `slug`, `logo`, `name` (useful for front-end to fetch canonical list rather than bundling in the JS).

7. Admin/auth endpoints (optional): POST /api/auth/login

Authentication & authorization notes:

- For public create (`POST /api/experiences`) allow anonymous submissions but consider rate-limiting and spam protection (reCAPTCHA).
- For admin endpoints (delete, moderation) require authentication (JWT session).

---

## 6. Sample Express route skeleton (minimal)

```js
// server.js (simple)
const express = require("express");
const mongoose = require("mongoose");
const Experience = require("./models/Experience");
const Company = require("./models/Company");

const app = express();
app.use(express.json());

app.get("/api/experiences", async (req, res) => {
  const { companySlug, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (companySlug) filter.companySlug = companySlug;
  const skip = (page - 1) * limit;
  const [data, total] = await Promise.all([
    Experience.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Experience.countDocuments(filter),
  ]);
  res.json({ data, meta: { page: Number(page), limit: Number(limit), total } });
});

app.post("/api/experiences", async (req, res) => {
  const payload = req.body;
  // validate payload server-side (schema validation)
  const created = await Experience.create(payload);
  res.status(201).json(created);
});

app.get("/api/experiences/:id", async (req, res) => {
  const exp = await Experience.findById(req.params.id);
  if (!exp) return res.status(404).json({ message: "Not found" });
  res.json(exp);
});

app.listen(process.env.PORT || 4000);
```

---

## 7. Migration strategy: localStorage → server

Steps:

1. Export localStorage experiences: from the browser console or by adding a temporary endpoint in the frontend to `console.log(localStorage.getItem('experiences'))` and copy the JSON.
2. Normalize records: ensure each record has a `companySlug` (use same `slugify` util as frontend), ensure `roundDetails` is an array (not an object keyed by round), and generate `createdAt` if missing.
3. Use a migration script (Node) that reads a local JSON file and POSTs each experience to `/api/experiences` (with small delays or concurrency limits to avoid overloading the server).

Example migration script outline (Node):

```js
const fs = require("fs");
const axios = require("axios");
const data = JSON.parse(fs.readFileSync("./local-experiences.json", "utf8"));

(async () => {
  for (const item of data) {
    // normalize
    if (item.roundDetails && !Array.isArray(item.roundDetails)) {
      // convert object map -> array
      item.roundDetails = Object.keys(item.roundDetails)
        .sort()
        .map((k) => item.roundDetails[k]);
    }
    item.companySlug = slugify(item.company || item.companyName || "unknown");
    try {
      const res = await axios.post(
        "http://localhost:4000/api/experiences",
        item
      );
      console.log("created", res.data._id || res.data.id);
    } catch (err) {
      console.error("failed", err.message);
    }
    await new Promise((r) => setTimeout(r, 100));
  }
})();
```

4. After verifying migration and records in DB, clear localStorage to avoid duplicates.

---

## 8. Indexing & performance recommendations

- Index `companySlug` for fast filters on `/experiences/:companySlug`.
- Index `createdAt` for sorting by latest.
- Add text indexes across `summary`, `feedbackDetails.generalAdvice`, and `roundDetails.summary` for search features.
- For Postgres, use `GIN` index on `round_details`/`feedback_details` JSONB where you need to query nested attributes.
- Add compound index `{ companySlug, createdAt: -1 }` for the common query of "latest experiences for a company".

---

## 9. Security & Privacy

- Use HTTPS in production.
- Protect admin endpoints with JWT / session authentication.
- Rate-limit `POST /api/experiences` or add CAPTCHA to prevent spam.
- If storing `email`, treat as PII: restrict access, log carefully, and follow privacy laws (GDPR, etc.) where applicable.

---

## 10. Frontend integration notes

- Add `src/Services.jsx/api.js` (or update existing) to centralize requests; configure baseURL with `REACT_APP_API_BASE`.

Example `src/Services.jsx/api.js`:

```js
import axios from "axios";
const baseURL = process.env.REACT_APP_API_BASE || "http://localhost:4000/api";
export default axios.create({ baseURL });
```

- In `ExperienceContext.jsx`:
  - Replace localStorage load with `GET /experiences` on mount.
  - Replace `addExperience` to `POST /experiences` and push returned object into context.
  - For `ReviewDetail.jsx`, if experience is missing from context, fallback to `GET /experiences/:id`.

---

## 11. Sample curl requests

Create experience:

```bash
curl -X POST http://localhost:4000/api/experiences \
  -H "Content-Type: application/json" \
  -d '{ "name": "Alice", "company": "Example Inc", "companySlug": "example-inc", "role": "SWE", "roundDetails": [{"roundIndex":1,"title":"Online test"}], "feedbackDetails": {"result":"Selected"} }'
```

Get experiences for a company:

```bash
curl "http://localhost:4000/api/experiences?companySlug=google&page=1&limit=20"
```

Get single experience:

```bash
curl http://localhost:4000/api/experiences/<id>
```

---

## 12. Optional extras I can add for you

- A runnable backend scaffold (`backend/` folder) with `Express`, `Mongoose`, endpoints and models plus a `.env.example` and `README.md`.
- A migration script that reads an exported `local-experiences.json` and posts to the new API, including normalization rules.
- Frontend changes in `src/context/ExperienceContext.jsx` to use the API instead of localStorage, with optimistic UI patterns.

Tell me which of the optional extras you want next and I will scaffold it and run a quick local test.
