import React, { useState, useEffect } from "react";

const SALARY_OPTIONS = [
  "N/A (Not Applicable)",
  "Not Disclosed",
  "0-5 LPA",
  "5-10 LPA",
  "10-15 LPA",
  "15-20 LPA",
  "20+ LPA",
];

const EXPERIENCE_RATING = ["Great", "Good", "Average", "Challenging", "Poor"];

export default function FeedBackDetailsModal({ onClose, onNext, onPrev, initialData, onDataChange }) {
  const [result, setResult] = useState("");
  const [salaryRange, setSalaryRange] = useState("N/A (Not Applicable)");
  const [experienceRating, setExperienceRating] = useState("");
  const [preparationTips, setPreparationTips] = useState("");
  const [generalAdvice, setGeneralAdvice] = useState("");

  useEffect(() => {
    if (initialData) {
      setResult(initialData.result || "");
      setSalaryRange(initialData.salaryRange || "N/A (Not Applicable)");
      setExperienceRating(initialData.experienceRating || "");
      setPreparationTips(initialData.preparationTips || "");
      setGeneralAdvice(initialData.generalAdvice || "");
    }
  }, [initialData]);

  // Sync data changes to parent
  useEffect(() => {
    if (onDataChange) {
      onDataChange({
        result,
        salaryRange,
        experienceRating,
        preparationTips,
        generalAdvice,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, salaryRange, experienceRating, preparationTips, generalAdvice]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = {
      result,
      salaryRange,
      experienceRating,
      preparationTips,
      generalAdvice,
    };
    onNext?.(data);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl p-10 max-h-[90vh] overflow-y-auto">
        {/* TOP TABS */}
        <div className="flex items-center justify-between border-b border-gray-700 pb-4 mb-6">
          <div className="flex gap-10 text-gray-400">
            <button className="text-black font-medium pb-1">
              Feedback Details
            </button>
          </div>

          <button onClick={onClose} className="text-gray-400 hover:text-white text-xl">
            ✕
          </button>
        </div>

        {/* TITLE */}
        <h2 className="text-3xl font-semibold mb-2">Share Your Interview Experience</h2>
        <p className="text-gray-400 mb-8">
          Help other candidates prepare better by sharing your interview journey
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Outcome / Salary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="font-medium">Interview Result *</label>
              <select
                required
                value={result}
                onChange={(event) => setResult(event.target.value)}
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
              >
                <option value="">Select result</option>
                <option>Selected</option>
                <option>Rejected</option>
                <option>On Hold</option>
                <option>Ghosted / No Response</option>
              </select>
            </div>

            <div>
              <label className="font-medium">Salary Range (LPA)</label>
              <select
                value={salaryRange}
                onChange={(event) => setSalaryRange(event.target.value)}
                className="w-full mt-1 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
              >
                {SALARY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Experience Rating */}
          <div>
            <label className="font-medium">Overall Experience *</label>
            <div className="flex flex-wrap gap-3 mt-2">
              {EXPERIENCE_RATING.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setExperienceRating(option)}
                  className={`px-4 py-2 rounded-full border text-sm font-medium transition ${
                    experienceRating === option
                      ? "bg-orange-400 border-orange-400 text-white"
                      : "border-gray-300 text-gray-600 hover:border-orange-300 hover:text-orange-500"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
            {!experienceRating && (
              <p className="text-xs text-gray-500 mt-2">Pick the option that best matches your experience.</p>
            )}
          </div>

          {/* Preparation Tips */}
          <div>
            <label className="font-medium text-gray-800">Preparation Tips *</label>
            <textarea
              required
              rows={4}
              value={preparationTips}
              onChange={(event) => setPreparationTips(event.target.value)}
              placeholder="Share how you prepared, resources you used, or strategies that helped."
              className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 resize-none"
            />
          </div>

          {/* General Advice */}
          <div>
            <label className="font-medium text-gray-800">General Advice *</label>
            <textarea
              required
              rows={4}
              value={generalAdvice}
              onChange={(event) => setGeneralAdvice(event.target.value)}
              placeholder="Share advice for future candidates—what to expect, mindset, do's & don'ts."
              className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 resize-none"
            />
          </div>

          {/* FOOTER BUTTONS */}
          <div className="flex justify-between pt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white"
            >
              Save Draft
            </button>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={onPrev}
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Previous
              </button>

              <button
                type="submit"
                className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                disabled={!experienceRating}
              >
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}