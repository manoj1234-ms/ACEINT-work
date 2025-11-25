// Simple slugify helper: lowercases, trims, replaces spaces and non-alphanumerics
export default function slugify(str) {
  if (!str && str !== 0) return "";
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
