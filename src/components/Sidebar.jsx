import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <aside
      className="hidden md:block md:fixed md:inset-y-0 md:left-0 w-64 bg-white shadow-sm border-r z-50"
      aria-label="Primary Navigation"
    >
      <div className="h-16 flex items-center px-6 border-b">
        <Link to="/" className="text-xl font-bold text-slate-800">
          InterviewXP
        </Link>
      </div>

      <nav
        className="p-4 space-y-2 text-sm font-medium text-slate-700"
        aria-label="Main navigation"
      >
        <Link to="/" className="block px-3 py-2 rounded hover:text-blue-600">
          Home
        </Link>
        <Link
          to="/companies"
          className="block px-3 py-2 rounded hover:text-blue-600"
        >
          Companies
        </Link>
        <Link
          to="/companies/all"
          className="block px-3 py-2 rounded hover:text-blue-600"
        >
          All Companies
        </Link>
        <Link
          to="/experiences"
          className="block px-3 py-2 rounded hover:text-blue-600"
        >
          Interview Experiences
        </Link>
        {/* <Link
          to="/contact"
          className="block px-3 py-2 rounded hover:text-blue-600"
        >
          Contact
        </Link> */}

        <div className="pt-4 border-t">
          <Link
            to="/admin/login"
            className="block px-3 py-2 rounded bg-blue-200 text-slate-700 hover:bg-blue-300"
          >
            Admin
          </Link>
        </div>
      </nav>
    </aside>
  );
}
