// src/pages/Contact.jsx
import React from "react";

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">

      <h1 className="text-3xl font-bold text-slate-800 mb-8">
        Contact Us
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

        {/* Contact Info */}
        <div>
          <h2 className="text-xl font-semibold text-slate-800">Get in touch</h2>
          <p className="text-slate-600 mt-2">
            Have questions or suggestions? We'd love to hear from you!
          </p>

          <div className="mt-6 space-y-3 text-slate-700">
            <p>📧 Email: <strong>hello@interviewxp.com</strong></p>
            <p>🌐 Website: www.interviewxp.com</p>
            <p>📌 Location: India</p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 rounded-xl shadow border">
          <div className="space-y-4">

            <div>
              <label className="font-medium text-slate-700">Your Name</label>
              <input
                className="w-full p-3 mt-1 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-blue-500"
                placeholder="Enter name"
              />
            </div>

            <div>
              <label className="font-medium text-slate-700">Email</label>
              <input
                className="w-full p-3 mt-1 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-blue-500"
                placeholder="Enter email"
              />
            </div>

            <div>
              <label className="font-medium text-slate-700">Message</label>
              <textarea
                rows="4"
                className="w-full p-3 mt-1 border rounded-lg bg-slate-50 focus:ring-2 focus:ring-blue-500"
                placeholder="Write your message here..."
              ></textarea>
            </div>

            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 w-full">
              Send Message
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
