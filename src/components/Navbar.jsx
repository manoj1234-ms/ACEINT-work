import React from "react";
import { Link } from "react-router-dom";

export default function Navbar({ onOpenSubmitModal }) {
  return (
    <nav className="w-full bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="text-xl font-bold text-slate-800">
          InterviewXP
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/companies" className="hover:text-blue-600">Companies</Link>
          <Link to="/roadmaps" className="hover:text-blue-600">Roadmaps</Link>
          <Link to="/experiences" className="hover:text-blue-600">Interview Experiences</Link>
          <Link to="/contact" className="hover:text-blue-600">Contact</Link>
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-4">

          {/* Submit Button
          <button
            onClick={onOpenSubmitModal}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700 transition"
          >
            Submit Experience
          </button> */}

           {/* Admin Button */}
          <Link
            to="/admin/login"
            className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm transition bg-blue-200"
          >
            Admin
          </Link>

        </div>

      </div>
    </nav>
  );
}

