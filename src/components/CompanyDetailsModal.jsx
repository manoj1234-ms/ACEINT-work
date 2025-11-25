import React, { useState, useEffect } from "react";

export default function CompanyDetailsModal({ onClose, onNext, onPrev, initialData, onDataChange }) {
  const [formData, setFormData] = useState({
    companyName: "",
    position: "",
    difficulty: "",
    timeline: "",
    applySource: "",
    mode: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const handleChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    onDataChange?.(updated);
  };
  return (
    <div className="fixed inset-0 bg-primary backdrop-blur-sm flex items-center justify-center z-[50]">
      {/* MODAL BOX */}
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8 max-h-[90vh] overflow-y-auto">

        {/* TOP TABS */}
        <div className="flex items-center justify-between border-b border-gray-700 pb-4 mb-6">
          <div className="flex gap-10 text-gray-400">
            <button className="text-black font-medium pb-1">
              Company Details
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

        {/* FORM */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onNext?.(formData);
          }}
          className="space-y-6"
        >
          {/* Company Name */}
          <div>
            <label className="font-medium">Company Name *</label>
            <input
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => handleChange("companyName", e.target.value)}
              placeholder="Enter Company name"
              className="w-full mt-1 p-3 border rounded-lg"
            />
            <p className="text-red-400 text-sm mt-1">Company name is required</p>
          </div>

          {/* Position */}
          <div>
            <label className="font-medium">Job Position Applied *</label>
            <input
              type="text"
              required
              value={formData.position}
              onChange={(e) => handleChange("position", e.target.value)}
              placeholder="Enter position applied"
              className="w-full mt-1 p-3 border rounded-lg"
            />
            <p className="text-red-400 text-sm mt-1">Position is required</p>
          </div>

          {/* Difficulty / Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="font-medium">Difficulty Level *</label>
              <select
                required
                value={formData.difficulty}
                onChange={(e) => handleChange("difficulty", e.target.value)}
                className="w-full mt-1 p-3 border rounded-lg"
              >
                <option value="">Select difficulty</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
                <option>Easy-Medium</option>
                <option>Medium-Hard</option>
                <option>Very Hard</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Interview Timeline *</label>
              <select
                required
                value={formData.timeline}
                onChange={(e) => handleChange("timeline", e.target.value)}
                className="w-full mt-1 p-3 border rounded-lg"
              >
                <option value="">Select timeline</option>
                <option>0-1 Weeks</option>
                <option>1-2 Weeks</option>
                <option>2-3 Weeks</option>
                <option>3-4 Weeks</option>
                <option>4-5 Weeks</option>
                <option>5-6 Weeks</option>
                <option>6+ Weeks</option>
                
              </select>
            </div>
          </div>

          {/* Apply method / Mode */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-1">How did you apply? *</label>
              <select
                required
                value={formData.applySource}
                onChange={(e) => handleChange("applySource", e.target.value)}
                className="w-full mt-1 p-3 border rounded-lg"
              >
                <option value="">Select source</option>
                <option>Company Website</option>
                <option>Referral</option>
                <option>LinkedIn</option>
                <option>Job Portal</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm mb-1">Interview Mode *</label>
              <select
                required
                value={formData.mode}
                onChange={(e) => handleChange("mode", e.target.value)}
                className="w-full mt-1 p-3 border rounded-lg"
              >
                <option value="">Select mode</option>
                <option>Remote</option>
                <option>Onsite</option>
                <option>Hybrid</option>
                <option>Other</option>
              </select>
            </div>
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
              >
                Next
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
