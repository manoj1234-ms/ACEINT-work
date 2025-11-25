import React, { useState, useEffect } from "react";

const ROUND_COUNT_OPTIONS = Array.from({ length: 10 }, (_, index) => index + 1);
const DEFAULT_ROUND_DATA = {
  name: "",
  type: "",
  mode: "",
  difficulty: "",
  duration: "",
  summary: "",
};

export default function RoundDetailsModal({ onClose, onNext, onPrev, initialData, onDataChange }) {
  const [roundCount, setRoundCount] = useState(1);
  const [expandedRound, setExpandedRound] = useState(1);
  const [roundDetails, setRoundDetails] = useState(
    ROUND_COUNT_OPTIONS.reduce((acc, round) => {
      acc[round] = { ...DEFAULT_ROUND_DATA };
      return acc;
    }, {})
  );

  // Initialize from initialData if available
  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setRoundDetails((prev) => {
        const updated = { ...prev };
        Object.keys(initialData).forEach((key) => {
          updated[key] = { ...DEFAULT_ROUND_DATA, ...initialData[key] };
        });
        return updated;
      });
      // Set round count based on saved data
      const savedRoundCount = Math.max(...Object.keys(initialData).map(Number), 1);
      setRoundCount(savedRoundCount);
      setExpandedRound(savedRoundCount);
    }
  }, [initialData]);

  const activeRounds = Array.from({ length: roundCount }, (_, index) => index + 1);

  const handleChange = (round, field, value) => {
    const updated = {
      ...roundDetails,
      [round]: {
        ...roundDetails[round],
        [field]: value,
      },
    };
    setRoundDetails(updated);
    // Notify parent of data change
    const payload = activeRounds.reduce((acc, r) => {
      acc[r] = updated[r];
      return acc;
    }, {});
    onDataChange?.(payload);
  };

  const handleRoundCountChange = (count) => {
    setRoundCount(count);
    setExpandedRound((prev) => (prev && prev <= count ? prev : count));
    // Notify parent of round count change
    const payload = Array.from({ length: count }, (_, index) => index + 1).reduce((acc, r) => {
      acc[r] = roundDetails[r] || { ...DEFAULT_ROUND_DATA };
      return acc;
    }, {});
    onDataChange?.(payload);
  };

  const toggleRoundCollapse = (round) => {
    setExpandedRound((prev) => (prev === round ? null : round));
  };

  const handleClearRound = (round) => {
    setRoundDetails((prev) => ({
      ...prev,
      [round]: { ...DEFAULT_ROUND_DATA },
    }));
  };

  const handleDeleteRound = (round) => {
    if (roundCount === 1) {
      handleClearRound(1);
      return;
    }

    setRoundDetails((prev) => {
      const updated = { ...prev };
      for (let current = round; current < roundCount; current += 1) {
        updated[current] = { ...updated[current + 1] };
      }
      updated[roundCount] = { ...DEFAULT_ROUND_DATA };
      return updated;
    });

    setRoundCount((prevCount) => {
      const nextCount = Math.max(1, prevCount - 1);
      setExpandedRound((prevExpanded) => {
        if (prevExpanded === round) {
          return Math.min(round, nextCount) || 1;
        }
        if (prevExpanded > round) {
          return prevExpanded - 1;
        }
        return prevExpanded;
      });
      return nextCount;
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const payload = activeRounds.reduce((acc, round) => {
      acc[round] = roundDetails[round];
      return acc;
    }, {});
    onNext?.(payload);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl p-10 max-h-[90vh] overflow-y-auto">
        {/* TOP TABS */}
        <div className="flex items-center justify-between border-b border-gray-700 pb-4 mb-6">
          <div className="flex gap-10 text-gray-400">
            <button className="text-black font-medium pb-1">
              Rounds Details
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

        {/* ROUND HEADER */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-lg font-semibold text-gray-900">Interview Rounds</p>

            <label className="flex items-center gap-3 text-sm font-medium text-gray-600">
              <span>Number of Rounds:</span>
              <select
                value={roundCount}
                onChange={(event) => handleRoundCountChange(Number(event.target.value))}
                className="border rounded-lg px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-200"
              >
                {ROUND_COUNT_OPTIONS.map((round) => (
                  <option key={round} value={round}>
                    {round}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {activeRounds.map((round) => (
            <div
              key={round}
              className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <button
                type="button"
                onClick={() => toggleRoundCollapse(round)}
                className="w-full flex items-center justify-between bg-gray-100 px-6 py-4 text-left"
              >
                <div>
                  <p className="text-lg font-semibold text-gray-900">Round {round}</p>
                  <p className="text-sm text-gray-500">Interview Round</p>
                </div>
                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleDeleteRound(round);
                    }}
                    className="text-gray-400 hover:text-red-500 transition"
                    title="Delete this round"
                  >
                    🗑️
                  </button>
                  <span
                    className={`text-xl transition-transform ${expandedRound === round ? "rotate-180" : ""
                      }`}
                  >
                    ▼
                  </span>
                </div>
              </button>

              {expandedRound === round && (
                <div className="bg-white p-6 space-y-5">
                  <div>
                    <label className="font-medium text-gray-800">Round Name *</label>
                    <input
                      type="text"
                      required
                      value={roundDetails[round].name}
                      onChange={(event) =>
                        handleChange(round, "name", event.target.value)
                      }
                      placeholder="Eg. Technical Round 1"
                      className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-medium text-gray-800">Round Type *</label>
                      <select
                        required
                        value={roundDetails[round].type}
                        onChange={(event) =>
                          handleChange(round, "type", event.target.value)
                        }
                        className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
                      >
                        <option value="">Select type</option>
                        <option>Technical</option>
                        <option>Coding Test</option>
                        <option>HR</option>
                        <option>Behavioral</option>
                        <option>Case Study</option>
                        <option>Managerial</option>
                        <option>System Design</option>
                        <option>Aptitude Test</option>
                        <option>Group Discussion</option>
                        <option>Cultural Fit</option>
                        <option>Final Interview</option>
                        <option>Executive/LeaderShip</option>
                        <option>Offer Discussion</option>
                        <option>Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-medium text-gray-800">Mode *</label>
                      <select
                        required
                        value={roundDetails[round].mode}
                        onChange={(event) =>
                          handleChange(round, "mode", event.target.value)
                        }
                        className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
                      >
                        <option value="">Select mode</option>
                        <option>Remote</option>
                        <option>Onsite</option>
                        <option>Hybrid</option>
                        <option>Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-medium text-gray-800">Difficulty Level *</label>
                      <select
                        required
                        value={roundDetails[round].difficulty}
                        onChange={(event) =>
                          handleChange(round, "difficulty", event.target.value)
                        }
                        className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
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
                      <label className="font-medium text-gray-800">Duration (mins) *</label>
                      <input
                        type="number"
                        min="5"
                        step="5"
                        required
                        value={roundDetails[round].duration}
                        onChange={(event) =>
                          handleChange(round, "duration", event.target.value)
                        }
                        placeholder="60"
                        className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-medium text-gray-800">Round Summary *</label>
                    <textarea
                      required
                      rows={5}
                      value={roundDetails[round].summary}
                      onChange={(event) =>
                        handleChange(round, "summary", event.target.value)
                      }
                      placeholder="Share round overview, key questions, tips, etc."
                      className="w-full mt-2 p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 resize-none"
                    />
                  </div>
                </div>
              )}
            </div>
          ))}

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
