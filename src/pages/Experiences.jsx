// src/pages/Experiences.jsx
import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
import slugify from "../utils/slugify";
import { useExperiences } from "../context/ExperienceContext";
import { companies } from "../utils/companies";

export default function Experiences() {
  const { company: companyParam } = useParams();
  // companyParam is a slug (URL). decode it and use it to look up display name.
  const companySlug = companyParam ? decodeURIComponent(companyParam) : null;
  const companyObj = companySlug
    ? companies.find((c) => c.slug === companySlug)
    : null;
  const companyDisplayName = companyObj ? companyObj.name : companySlug;
  const { experiences, toggleLike, toggleSave, shareExperience } =
    useExperiences();
  const navigate = useNavigate();
  const [filter, setFilter] = useState("All");
  const [sortBy, setSortBy] = useState("Latest");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter experiences
  const filtered = useMemo(() => {
    let filtered = experiences;

    // If route contains a company param, filter by that company first
    if (companySlug) {
      filtered = filtered.filter((exp) => {
        // match by slugified company name so matching is stable
        return slugify(exp.company) === companySlug;
      });
    }

    // Then apply difficulty filter
    if (filter !== "All") {
      filtered = filtered.filter((exp) => exp.difficulty === filter);
    }

    return filtered;
  }, [experiences, filter, companySlug]);

  // Sort experiences
  const sorted = useMemo(() => {
    const sorted = [...filtered];

    if (sortBy === "Latest") {
      sorted.sort((a, b) => b.timestamp - a.timestamp);
    } else if (sortBy === "Upvotes") {
      sorted.sort((a, b) => b.upvotes - a.upvotes);
    }

    return sorted;
  }, [filtered, sortBy]);

  // PAGINATION LOGIC
  const totalItems = sorted.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const paginatedItems = sorted.slice(startIndex, endIndex);

  // LATEST 3 FOR HOME PAGE (not paginated)
  const latestExperiences = [...experiences]
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, 3);

  const getCompanyLogo = (company) => {
    const companyData = companies.find((c) => c.slug === slugify(company));
    return companyData ? companyData.logo : company[0];
  };

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      case "Hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 bg-[#F4F8FF] min-h-screen">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            {companyDisplayName
              ? `${companyDisplayName} — Interview Experiences`
              : "Interview Experiences"}
          </h1>
          {companyDisplayName && (
            <p className="text-slate-600 mt-2">
              Showing experiences for <strong>{companyDisplayName}</strong>.
              <button
                onClick={() => window.history.back()}
                className="underline text-blue-600 ml-2"
              >
                Go back
              </button>
            </p>
          )}
        </div>
        {/* <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-900  transition font-medium">
          View all
        </button> */}
      </div>

      {/* Filters and Sort */}
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-4">
          <span className="text-slate-700 font-medium">Filter by</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 rounded-lg border border-blue-500 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="All">All</option>
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-slate-700 font-medium">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 rounded-lg border border-blue-500 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="Latest">Latest</option>
            <option value="Upvotes">Upvotes</option>
          </select>
        </div>
      </div>

      {/* Experience Cards */}
      <div className="space-y-6">
        {paginatedItems.length === 0 ? (
          <div className="p-8 bg-white rounded-xl shadow-lg border border-gray-200 text-center">
            <h3 className="text-lg font-semibold mb-2">No experiences found</h3>
            <p className="text-slate-600 mb-4">
              There are no interview experiences that match the current filters.
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => (window.location.href = "/experiences")}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                View all
              </button>
              <button
                onClick={() => {
                  setFilter("All");
                  setSortBy("Latest");
                }}
                className="px-4 py-2 bg-gray-200 rounded"
              >
                Reset filters
              </button>
            </div>
          </div>
        ) : (
          paginatedItems.map((exp) => {
            return (
              <div
                key={exp.id}
                onClick={() => navigate(`/review/${exp.id}`)}
                role="button"
                className="p-6 bg-white rounded-xl shadow-lg border border-gray-200 hover:shadow-xl transition cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-start gap-4">
                    <img
                      src={getCompanyLogo(exp.company)}
                      alt={exp.company}
                      className="w-12 h-12 rounded-full object-contain"
                    />
                    <div>
                      <h2 className="text-lg font-semibold text-black">
                        {exp.company} | {exp.role}
                      </h2>
                      <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                          {exp.rounds} Rounds
                        </span>
                        <span className="flex items-center gap-1">
                          <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                            />
                          </svg>
                          {exp.problems} Problems
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Like, Share, Save buttons */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(exp.id);
                      }}
                      className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition"
                    >
                      <svg
                        className={`w-5 h-5 ${
                          exp.isLiked ? "fill-red-500 text-red-500" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                        />
                      </svg>
                      <span>{exp.upvotes}</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        shareExperience(exp.id);
                      }}
                      className="text-gray-600 hover:text-blue-500 transition"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(exp.id);
                      }}
                      className={`transition ${
                        exp.isSaved
                          ? "text-yellow-500"
                          : "text-gray-600 hover:text-yellow-500"
                      }`}
                    >
                      <svg
                        className={`w-5 h-5 ${
                          exp.isSaved ? "fill-yellow-500" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex gap-2 mb-4">
                  <span
                    className={`px-3 py-1 text-xs rounded-full ${getDifficultyColor(
                      exp.difficulty
                    )}`}
                  >
                    {exp.difficulty}
                  </span>
                  <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                    {exp.mode}
                  </span>
                  <span className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700">
                    {exp.experience}
                  </span>
                </div>

                {/* Summary */}
                <div className="mb-4">
                  <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                    <li>{exp.summary}</li>
                  </ul>
                </div>

                {/* Footer */}
                <div className="flex justify-between items-center pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    <span>-{exp.name}</span>
                    <span className="ml-2">{exp.experience}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">
                      Posted {exp.postedDays} days ago
                    </span>
                    {exp.result && (
                      <span className="px-3 py-1 text-xs rounded-full bg-green-500 text-white">
                        {exp.result}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}

        {/* PAGINATION BAR UNDER LATEST 3 */}
        <div className="w-full flex justify-between items-center mt-10 p-4 bg-white border border-blue-500 rounded-xl">
          {/* ITEMS PER PAGE */}
          <div className="flex items-center gap-3">
            <span className="text-black">Items per page</span>
            <select
              className="bg-transparent border border-blue-500 px-3 py-1 rounded-lg text-black"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
            >
              <option className="text-black" value="5">
                5
              </option>
              <option className="text-black" value="10">
                10
              </option>
              <option className="text-black" value="20">
                20
              </option>
              <option className="text-black" value="50">
                50
              </option>
            </select>
          </div>

          {/* RANGE INFO */}
          <div className="text-black">
            {startIndex + 1} – {Math.min(endIndex, totalItems)} of {totalItems}{" "}
            items
          </div>

          {/* PAGE CONTROLS */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => currentPage > 1 && setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === 1
                  ? "px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-900  transition font-medium"
                  : "px-6 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-600  transition font-bold"
              }`}
            >
              Prev
            </button>

            <span className="text-black">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() =>
                currentPage < totalPages && setCurrentPage(currentPage + 1)
              }
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === totalPages
                  ? "px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-900  transition font-medium"
                  : "px-6 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-600  transition font-medium"
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
