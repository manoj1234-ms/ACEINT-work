import React, { useState } from "react";

export default function PersonalDetailsModal({
  onClose,
  onNext,
  onDataChange,
  initialData,
}) {
  const [name, setName] = useState(initialData?.name || "");
  const [email, setEmail] = useState(initialData?.email || "");
  const [company, setCompany] = useState(initialData?.company || "");
  const [role, setRole] = useState(initialData?.role || "");
  const [difficulty, setDifficulty] = useState(initialData?.difficulty || "");
  const [fullExperience, setFullExperience] = useState(
    initialData?.fullExperience || ""
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      name,
      email,
      company,
      role,
      difficulty,
      fullExperience,
    };
    onDataChange?.(data);
    onNext(data);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8 max-h-[90vh] overflow-y-auto">

        {/* TOP HEADER */}
        <div className="flex justify-between items-center border-b pb-4 mb-6">
          <h2 className="text-2xl font-semibold text-slate-800">
            Submit Your Interview Experience
          </h2>
          <button onClick={onClose} className="text-gray-500 hover:text-black text-xl">
            ✕
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* FULL NAME */}
          <div>
            <label className="font-medium">Full Name *</label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full mt-1 p-3 border rounded-lg"
            />
          </div>

          {/* EMAIL */}
          <div>
            <label className="font-medium">Email *</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              className="w-full mt-1 p-3 border rounded-lg"
            />
          </div>

          {/* COMPANY + ROLE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="font-medium">Company Name *</label>
              <input
                required
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g., Google"
                className="w-full mt-1 p-3 border rounded-lg"
              />
            </div>

            <div>
              <label className="font-medium">Role / Position *</label>
              <input
                required
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g., Software Engineer"
                className="w-full mt-1 p-3 border rounded-lg"
              />
            </div>
          </div>

          {/* DIFFICULTY DROPDOWN */}
          <div>
            <label className="font-medium">Difficulty *</label>
            <select
              required
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full mt-1 p-3 border rounded-lg"
            >
              <option value="">Select difficulty level</option>
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* FULL EXPERIENCE TEXTAREA */}
          <div>
            <label className="font-medium">Full Experience *</label>
            <textarea
              required
              rows={6}
              value={fullExperience}
              onChange={(e) => setFullExperience(e.target.value)}
              placeholder="Share your interview experience in detail…"
              className="w-full mt-1 p-3 border rounded-lg"
            ></textarea>
          </div>

          {/* BUTTONS */}
          <div className="flex justify-between pt-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-gray-200 rounded-lg hover:bg-gray-300"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Continue to Next Step
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
