import React, { useState } from "react";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar (md+) */}
      <Sidebar />

      {/* Mobile topbar with hamburger */}
      <header className="md:hidden fixed top-0 left-0 right-0 bg-white shadow-sm z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="text-lg font-bold text-slate-800">InterviewXP</div>
          <button
            aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((s) => !s)}
            className="p-2 rounded-md text-slate-700 hover:bg-slate-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  mobileOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />

          <aside className="relative w-64 bg-white shadow-xl p-4">
            <div className="h-16 flex items-center px-2 border-b mb-4">
              <div className="text-lg font-bold text-slate-800">
                InterviewXP
              </div>
            </div>

            <nav className="space-y-2 text-sm font-medium text-slate-700">
              <a
                href="/"
                className="block px-3 py-2 rounded hover:text-blue-600"
              >
                Home
              </a>
              <a
                href="/companies"
                className="block px-3 py-2 rounded hover:text-blue-600"
              >
                Companies
              </a>
              <a
                href="/companies/all"
                className="block px-3 py-2 rounded hover:text-blue-600"
              >
                All Companies
              </a>
              <a
                href="/experiences"
                className="block px-3 py-2 rounded hover:text-blue-600"
              >
                Interview Experiences
              </a>
              <a
                href="/contact"
                className="block px-3 py-2 rounded hover:text-blue-600"
              >
                Contact
              </a>
              <div className="pt-4 border-t">
                <a
                  href="/admin/login"
                  className="block px-3 py-2 rounded bg-blue-200 text-slate-700 hover:bg-blue-300"
                >
                  Admin
                </a>
              </div>
            </nav>
          </aside>
        </div>
      )}

      {/* Main content: add top padding on small screens to avoid topbar overlap, and left margin on md+ for sidebar */}
      <main className="pt-16 md:pt-0 md:ml-64 flex flex-col min-h-screen">
        {children}
      </main>
    </div>
  );
}
