import { useState } from "react";
import React from "react";
import { Link } from "react-router-dom";
import { companies } from "../utils/companies";

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Companies");

  const categories = [
    "All Companies",
    "Product Based",
    "Service Based",
    "Start-up",
    "Others",
  ];

  const filteredCompanies = companies.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All Companies" || c.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-[#F4F8FF] pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6">
        {/* Search Bar */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-3 rounded-xl bg-white border border-slate-300 text-slate-800 mb-6 shadow-sm"
          placeholder="Search by company or position"
        />

        {/* Categories */}
        <div className="flex gap-3 mb-8 overflow-x-auto">
          {categories.map((cat, index) => (
            <button
              key={index}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full whitespace-nowrap ${
                activeCategory === cat
                  ? "bg-blue-700 text-white"
                  : "bg-white text-slate-700 border border-slate-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCompanies.map((company, idx) => (
            <Link
              key={idx}
              to={`/experiences/${encodeURIComponent(company.slug)}`}
              className="bg-white p-6 rounded-xl border border-slate-200 text-center hover:border-orange-400 transition shadow-md block"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="h-12 mx-auto mb-4 object-contain"
              />
              <h3 className="text-xl font-semibold mb-2 text-slate-800">
                {company.name}
              </h3>
              <p className="text-sm text-slate-600 mb-1">
                👥 {company.experiences}
              </p>
              <p className="text-xs text-slate-500">{company.type}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
