// src/pages/ReviewDetail.jsx
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useExperiences } from "../context/ExperienceContext";
import slugify from "../utils/slugify";

export default function ReviewDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { experiences } = useExperiences();

  // find the experience by id (ids stored as numbers)
  const expId = Number(id);
  const experience = experiences.find((e) => e.id === expId);

  if (!experience) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-2">Experience not found</h2>
          <p className="text-slate-600 mb-4">
            The requested experience does not exist.
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(-1)}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Go back
            </button>
            <button
              onClick={() => navigate("/experiences")}
              className="px-4 py-2 bg-gray-100 rounded"
            >
              View all experiences
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleApprove = () => {
    alert("Experience Approved!");
    navigate("/admin/dashboard");
  };

  const handleReject = () => {
    alert("Experience Rejected!");
    navigate("/admin/dashboard");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center py-12 px-6">
      <div className="w-full max-w-4xl bg-white p-10 rounded-2xl shadow-lg border">
        {/* Title */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              {experience.company} — {experience.role}
            </h1>
            <div className="text-sm text-slate-500 mt-3">
              Posted by {experience.name || "Anonymous"}
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() =>
                navigate(
                  `/experiences/${encodeURIComponent(
                    slugify(experience.company)
                  )}`
                )
              }
              className="px-4 py-2 bg-blue-500 rounded-lg text-lg text-white"
            >
              Back to experiences
            </button>
          </div>
        </div>
        <p className="text-slate-500 mb-8">
          Full interview details submitted by the user.
        </p>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <Info label="Full Name" value={experience.name || "Anonymous"} />
          <Info label="Company" value={experience.company} />
          <Info label="Role" value={experience.role} />
          <Info label="Difficulty" value={experience.difficulty} />
          <Info label="Interview Rounds" value={experience.rounds} />
          <Info label="Problems" value={experience.problems} />
          <Info label="Mode" value={experience.mode} />
          <Info label="Final Result" value={experience.result || "Pending"} />
        </div>

        {/* Full Experience / Feedback Summary */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-800 mb-2">
            Full Experience
          </h2>
          <p className="text-slate-700 leading-relaxed bg-slate-50 p-5 rounded-xl border">
            {experience.feedbackDetails?.generalAdvice ||
              experience.summary ||
              "No detailed experience provided."}
          </p>
        </div>

        {/* Preparation Tips */}
        {experience.feedbackDetails?.preparationTips && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-2">Preparation Tips</h3>
            <p className="text-slate-700 bg-slate-50 p-4 rounded-lg border">
              {experience.feedbackDetails.preparationTips}
            </p>
          </div>
        )}

        {/* Feedback Details */}
        <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Info
            label="Salary Range"
            value={experience.feedbackDetails?.salaryRange || "Not provided"}
          />
          <Info
            label="Overall Experience"
            value={
              experience.feedbackDetails?.experienceRating || "Not provided"
            }
          />
          <Info label="Applied Via" value={experience.applySource || ""} />
          <Info label="Timeline" value={experience.timeline || ""} />
        </div>

        {/* Round Details */}
        {experience.roundDetails &&
          Object.keys(experience.roundDetails).length > 0 && (
            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-3">Round Details</h3>
              <div className="space-y-4">
                {Object.keys(experience.roundDetails)
                  .sort((a, b) => Number(a) - Number(b))
                  .map((roundKey) => {
                    const rd = experience.roundDetails[roundKey];
                    return (
                      <div
                        key={roundKey}
                        className="p-4 bg-white border rounded-lg"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="text-lg font-semibold">
                              {rd.name || `Round ${roundKey}`}
                            </div>
                            <div className="text-sm text-gray-500">
                              {rd.type} • {rd.mode} • {rd.difficulty}
                            </div>
                          </div>
                          <div className="text-sm text-gray-500">
                            Duration: {rd.duration || "N/A"} mins
                          </div>
                        </div>
                        <div className="mt-3 text-slate-700">{rd.summary}</div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

        {/* Admin Comment Box */}
        <div className="mb-10">
          <label className="text-slate-700 font-medium">
            Admin Comments (Optional)
          </label>
          <textarea
            rows="4"
            className="w-full mt-2 p-4 border rounded-xl bg-slate-50 focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your notes or reason for approval/rejection..."
          ></textarea>
        </div>

        {/* Actions */}
        <div className="flex gap-4 justify-end">
          <button
            onClick={handleReject}
            className="px-6 py-3 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700"
          >
            Reject
          </button>

          <button
            onClick={handleApprove}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700"
          >
            Approve
          </button>
        </div>
      </div>
    </div>
  );
}

/* Small reusable UI info component */
function Info({ label, value }) {
  return (
    <div>
      <div className="text-slate-500 text-sm">{label}</div>
      <div className="text-slate-800 font-semibold">{value}</div>
    </div>
  );
}
