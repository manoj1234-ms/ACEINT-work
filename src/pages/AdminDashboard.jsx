// src/pages/AdminDashboard.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("pending");

  const sampleData = [
    {
      id: 1,
      name: "Manoj Sharma",
      company: "Google",
      role: "SDE Intern",
      date: "2025-01-12",
      preview: "Google SDE Intern hiring challenge experience...",
      status: "Pending",
    },
    {
      id: 2,
      name: "Riya Kumari",
      company: "Amazon",
      role: "Data Analyst",
      date: "2025-01-10",
      preview: "The Amazon data analyst interview began with SQL...",
      status: "Pending",
    },
  ];

  return (
    <div className="min-h-screen w-full flex bg-slate-100">

      {/* LEFT SIDEBAR */}
      <aside className="w-64 bg-white border-r shadow-sm p-6 flex flex-col">
        <h2 className="text-2xl font-bold text-slate-800 mb-8">
          Admin Panel
        </h2>

        <nav className="flex flex-col gap-4 text-slate-700 font-medium">
          <button
            onClick={() => setActiveTab("pending")}
            className={`${activeTab === "pending" ? "text-blue-600 font-semibold" : "hover:text-blue-500"}`}
          >
            Pending Reviews
          </button>

          <button
            onClick={() => setActiveTab("approved")}
            className={`${activeTab === "approved" ? "text-blue-600 font-semibold" : "hover:text-blue-500"}`}
          >
            Approved Reviews
          </button>

          <button
            onClick={() => setActiveTab("rejected")}
            className={`${activeTab === "rejected" ? "text-blue-600 font-semibold" : "hover:text-blue-500"}`}
          >
            Rejected Reviews
          </button>

          <button
            className="mt-10 text-red-500 hover:text-red-600"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-grow p-10">
        <h1 className="text-3xl font-bold text-slate-800 mb-6">
          {activeTab === "pending" && "Pending Reviews"}
          {activeTab === "approved" && "Approved Reviews"}
          {activeTab === "rejected" && "Rejected Reviews"}
        </h1>

        {/* TABLE */}
        <div className="bg-white p-6 rounded-xl shadow-md border">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b text-slate-600">
                <th className="py-3">User Name</th>
                <th>Company</th>
                <th>Role</th>
                <th>Date</th>
                <th>Preview</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {sampleData.map((item) => (
                <tr key={item.id} className="border-b hover:bg-slate-50">
                  <td className="py-4">{item.name}</td>
                  <td>{item.company}</td>
                  <td>{item.role}</td>
                  <td>{item.date}</td>
                  <td className="text-slate-600 text-sm max-w-xs line-clamp-1">{item.preview}</td>
                  <td>
                    <span
                      className={`px-3 py-1 text-xs rounded-lg ${
                        item.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : item.status === "Approved"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="flex gap-3 py-4">
                    <Link
                      to={`/admin/review/${item.id}`}
                      className="text-blue-600 hover:underline text-sm"
                    >
                      View
                    </Link>

                    <button className="px-3 py-1 bg-green-600 text-white rounded-md text-sm hover:bg-green-700">
                      Approve
                    </button>

                    <button className="px-3 py-1 bg-red-600 text-white rounded-md text-sm hover:bg-red-700">
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>
      </main>
    </div>
  );
}
