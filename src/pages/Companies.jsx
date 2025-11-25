import React from "react";
import { Link } from "react-router-dom";
import { companies as allCompanies } from "../utils/companies";

export default function Companies() {
  // show a few popular companies on home page
  const companies = allCompanies.slice(0, 4);

  return (
    <div className="min-h-screen bg-[#F4F8FF] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">
              Popular Company Experiences
            </h2>
            <p className="text-slate-600 mt-2">
              Explore interview experiences from top tech companies
            </p>
          </div>
          <Link
            to="/companies/all"
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-900  transition font-medium"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {companies.map((c, i) => (
            <Link
              key={i}
              to={`/experiences/${encodeURIComponent(c.slug)}`}
              className="bg-white p-6 rounded-xl border border-slate-200 text-center hover:border-orange-400 transition shadow-md block"
            >
              <img
                src={c.logo}
                alt={c.name}
                className="h-12 mx-auto mb-4 object-contain"
              />

              <h2 className="text-lg font-semibold mt-4">{c.name}</h2>

              <p className="text-sm text-slate-600 mb-2 mt-2">
                <span>👥</span> {c.experiences}
              </p>

              <p className="text-[13px] text-gray-400 mt-3">{c.type}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
