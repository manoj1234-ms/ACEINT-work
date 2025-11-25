// src/pages/AdminLogin.jsx
import React, { useState } from "react";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = () => {
    // Later: API integration (admin authentication)
    alert("Login clicked!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 relative overflow-hidden animate-fadeIn">

      {/* Background tech graphic */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <img
          src="https://cdn-icons-png.flaticon.com/512/9068/9068990.png"
          alt="background"
          className="w-80 mx-auto mt-20"
        />
      </div>

      {/* Login Box */}
      <div className="relative bg-white w-full max-w-md p-8 rounded-2xl shadow-lg border border-slate-200 animate-slideUp">

        {/* Title */}
        <h2 className="text-2xl font-bold text-center text-slate-800">
          Admin Login
        </h2>
        <p className="text-center text-slate-500 text-sm mt-1 mb-8">
          Secure access to admin dashboard
        </p>

        {/* Email */}
        <div className="mb-4">
          <label className="text-slate-700 font-medium">Email</label>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="admin@example.com"
            className="w-full mt-1 p-3 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Password */}
        <div>
          <label className="text-slate-700 font-medium">Password</label>
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            type="password"
            placeholder="Enter password"
            className="w-full mt-1 p-3 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="w-full mt-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Login
        </button>

        {/* Note */}
        <p className="text-center text-xs text-slate-400 mt-4">
          Authorized Admins Only
        </p>
      </div>

      {/* Animations */}
      <style>{`
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0 }
          to { opacity: 1 }
        }
        @keyframes slideUp {
          from { transform: translateY(25px); opacity: 0 }
          to { transform: translateY(0); opacity: 1 }
        }
      `}</style>
    </div>
  );
}
