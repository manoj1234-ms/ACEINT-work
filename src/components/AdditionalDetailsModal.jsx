// src/components/AdditionalDetailsModal.jsx
import React, { useState } from "react";

export default function AdditionalDetailsModal({ onClose }) {
  const [details, setDetails] = useState({
    rounds: "",
    duration: "",
    skills: "",
    result: "",
  });

  const handleChange = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    // later you will integrate API to submit both forms together
    alert("Experience submitted successfully!");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-md flex items-center justify-center z-50 animate-fadeIn">
      <div className="bg-slate-100 w-full max-w-lg rounded-2xl shadow-xl p-8 animate-slideUp">

        {/* Heading */}
        <h2 className="text-2xl font-bold text-slate-800 text-center">
          Step 2 — Additional Details
        </h2>
        <p className="text-slate-600 text-center mt-1 mb-6">
          Provide extra details to make your experience more useful for others.
        </p>

        <div className="space-y-4">

          {/* Interview Rounds */}
          <div>
            <label className="text-slate-700 font-medium">Interview Rounds</label>
            <input
              name="rounds"
              value={details.rounds}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., Coding + Technical + HR"
            />
          </div>

          {/* Duration */}
          <div>
            <label className="text-slate-700 font-medium">Duration of Process</label>
            <input
              name="duration"
              value={details.duration}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., 2 weeks, 1 month"
            />
          </div>

          {/* Skills */}
          <div>
            <label className="text-slate-700 font-medium">Skills Asked</label>
            <textarea
              name="skills"
              value={details.skills}
              onChange={handleChange}
              rows={3}
              className="w-full mt-1 p-3 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
              placeholder="e.g., DSA, System Design, Python, SQL…"
            />
          </div>

          {/* Final Result */}
          <div>
            <label className="text-slate-700 font-medium">Final Result</label>
            <select
              name="result"
              value={details.result}
              onChange={handleChange}
              className="w-full mt-1 p-3 border rounded-lg bg-white focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Result</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border text-slate-700 hover:bg-slate-200"
          >
            Close
          </button>

          <button
            onClick={handleSubmit}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.25s ease-in-out;
        }
        .animate-slideUp {
          animation: slideUp 0.25s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
        @keyframes slideUp {
          from { transform: translateY(25px); opacity: 0 }
          to { transform: translateY(0); opacity: 1 }
        }
      `}</style>
    </div>
  );
}
