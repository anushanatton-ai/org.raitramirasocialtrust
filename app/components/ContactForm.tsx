"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { MapPin, Phone, Mail, Send, CheckCircle, Clock } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Supporter / Visitor",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const roles = [
    "Farmer seeking support",
    "Student seeking digital/AI training",
    "Self-Help Group (SHG) applicant",
    "Potential Donor / Sponsor",
    "CSR Corporate Representative",
    "Volunteer candidate",
    "Supporter / Visitor",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate standard server settlement
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        role: "Supporter / Visitor",
        subject: "",
        message: "",
      });
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Contact visual details & SVG map */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          <img
            src="https://picsum.photos/seed/karnataka-countryside/600/300"
            alt="Karnataka Countryside Operations"
            referrerPolicy="no-referrer"
            className="w-full h-40 object-cover"
          />
          <div className="p-6 space-y-4">
            <h4 className="text-lg font-bold text-slate-800 tracking-tight font-sans">
              Trust Contact Desk
            </h4>

          <div className="space-y-4 text-sm text-slate-600 font-sans">
            {/* Address */}
            <div className="flex items-start space-x-3.5">
              <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-xl border border-emerald-100 mt-0.5 flex-shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-700 block text-xs uppercase tracking-wider font-mono">Registered Office</span>
                <span className="text-slate-600 font-sans block mt-0.5">
                  #37, First Floor, Pride Icon,
                  <br />
                  Gokul Road, Hubballi – 580030,
                  <br />
                  Karnataka, India.
                </span>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start space-x-3.5">
              <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-xl border border-emerald-100 mt-0.5 flex-shrink-0">
                <Phone className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-700 block text-xs uppercase tracking-wider font-mono">Call Desk</span>
                <a href="tel:+917676376221" className="text-emerald-800 font-semibold block mt-0.5 hover:underline">
                  +91 76763 76221
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start space-x-3.5">
              <div className="bg-emerald-50 text-emerald-800 p-2.5 rounded-xl border border-emerald-100 mt-0.5 flex-shrink-0">
                <Mail className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-700 block text-xs uppercase tracking-wider font-mono">Primary Email Link</span>
                <a href="mailto:raitamitrasocialtrust@gmail.com" className="text-emerald-800 font-semibold block mt-0.5 hover:underline break-all">
                  raitamitrasocialtrust@gmail.com
                </a>
              </div>
            </div>

            {/* Regular hours */}
            <div className="flex items-start space-x-3.5">
              <div className="bg-slate-50 text-slate-800 p-2.5 rounded-xl border border-slate-100 mt-0.5 flex-shrink-0">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold text-slate-700 block text-xs uppercase tracking-wider font-mono">Working Hours</span>
                <span className="text-slate-500 block mt-0.5 leading-tight">
                  Mon – Sat: 09:30 AM – 06:00 PM (IST)
                  <br />
                  <span className="text-[10px] text-gray-400">Closed on Sundays & Government Holidays</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* Interactive SVG Map of Gokul Road, Hubballi */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <h5 className="text-xs font-bold font-mono uppercase text-slate-500">Interactive Location Map</h5>
            <span className="text-[10px] text-emerald-800 font-semibold font-mono">HUBBALLI HUB</span>
          </div>

          <div className="relative border border-slate-100 bg-slate-50 rounded-xl overflow-hidden h-52">
            <svg viewBox="0 0 400 220" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              {/* Map grid lines */}
              <line x1="0" y1="20" x2="400" y2="20" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="60" x2="400" y2="60" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="100" x2="400" y2="100" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="140" x2="400" y2="140" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="0" y1="180" x2="400" y2="180" stroke="#f1f5f9" strokeWidth="1" />

              <line x1="50" y1="0" x2="50" y2="220" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="150" y1="0" x2="150" y2="220" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="250" y1="0" x2="250" y2="220" stroke="#f1f5f9" strokeWidth="1" />
              <line x1="350" y1="0" x2="350" y2="220" stroke="#f1f5f9" strokeWidth="1" />

              {/* Main Gokul Road: broad asphalt line */}
              <path
                d="M -10 110 Q 180 120 410 110"
                stroke="#cbd5e1"
                strokeWidth="32"
                strokeLinecap="square"
                fill="none"
              />
              <path
                d="M -10 110 Q 180 120 410 110"
                stroke="#64748b"
                strokeWidth="24"
                strokeLinecap="square"
                fill="none"
              />
              {/* Road markings */}
              <path
                d="M -10 110 Q 180 120 410 110"
                stroke="#ffffff"
                strokeWidth="2"
                strokeDasharray="6 8"
                strokeLinecap="square"
                fill="none"
                opacity="0.7"
              />

              {/* Airport Road Crossing */}
              <line x1="70" y1="-10" x2="70" y2="230" stroke="#cbd5e1" strokeWidth="24" />
              <line x1="70" y1="-10" x2="70" y2="230" stroke="#64748b" strokeWidth="18" />
              <line x1="70" y1="-10" x2="70" y2="230" stroke="#ffffff" strokeWidth="1" strokeDasharray="5 7" opacity="0.6" />

              {/* Buildings and Areas */}
              {/* Hubballi Airport representation */}
              <rect x="15" y="15" width="45" height="40" rx="4" fill="#e2e8f0" stroke="#94a3b8" />
              <text x="37" y="38" fontSize="8" fontFamily="sans-serif" fontWeight="bold" fill="#475569" textAnchor="middle">AIRPORT</text>

              {/* Nearby landmark block */}
              <rect x="290" y="30" width="75" height="35" rx="6" fill="#e2e8f0" stroke="#cbd5e1" />
              <text x="327" y="52" fontSize="7" fontFamily="sans-serif" fill="#475569" textAnchor="middle">Gokul Bus Stand</text>

              {/* Pride Icon Building (Dest Target) */}
              <rect x="205" y="138" width="85" height="52" rx="8" fill="#ecfdf5" stroke="#125c1a" strokeWidth="2" />
              {/* Highlight window patterns */}
              <line x1="215" y1="148" x2="230" y2="148" stroke="#a7f3d0" strokeWidth="3" />
              <line x1="215" y1="156" x2="230" y2="156" stroke="#a7f3d0" strokeWidth="3" />
              <line x1="240" y1="148" x2="255" y2="148" stroke="#a7f3d0" strokeWidth="3" />
              <line x1="240" y1="156" x2="255" y2="156" stroke="#a7f3d0" strokeWidth="3" />

              <text x="247" y="174" fontSize="8" fontFamily="sans-serif" fontWeight="bold" fill="#064e3b" textAnchor="middle">PRIDE ICON</text>
              <text x="247" y="184" fontSize="7" fontFamily="sans-serif" fill="#047857" textAnchor="middle">Office #37 (1st Floor)</text>

              {/* Road labels */}
              <text x="350" y="102" fontSize="7" fontFamily="sans-serif" fontWeight="bold" fill="#ffffff" textAnchor="middle" letterSpacing="0.1em">GOKUL ROAD</text>
              <text x="32" y="150" fontSize="7" fontFamily="sans-serif" fontWeight="bold" fill="#475569" transform="rotate(-90, 32, 150)" textAnchor="middle">AIRPORT RD</text>

              {/* High-value Glowing PIN pointer onto Pride Icon */}
              <g transform="translate(247, 138)">
                <circle cx="0" cy="0" r="10" fill="#10b981" opacity="0.3" className="animate-ping" style={{ transformOrigin: "center" }} />
                <path d="M 0 0 C -6 -10, -6 -24, 0 -30 C 6 -24, 6 -10, 0 0 Z" fill="#dc2626" />
                <circle cx="0" cy="-22" r="4.5" fill="#ffffff" />
              </g>
            </svg>
          </div>

          <p className="text-[11px] text-gray-500 leading-snug font-sans text-center">
            📍 Found opposite Pride Business Circle, Gokul Road. Commutes from Hubballi Airport take less than 5 minutes.
          </p>
        </div>
      </div>

      {/* Submission Feedback form */}
      <div className="lg:col-span-7">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 px-6 space-y-4"
            >
              <div className="mx-auto bg-emerald-50 text-emerald-800 w-16 h-16 rounded-full flex items-center justify-center border border-emerald-100">
                <CheckCircle className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 font-sans tracking-tight">
                Inquiry Logged Securely
              </h3>
              <p className="text-slate-600 font-sans text-sm max-w-md mx-auto leading-relaxed">
                Thank you for contacting **Raita Mitra Social Trust (R)**. Our executive team or trust secretary will review your case and respond to you at the provided email within 1-2 corporate working days.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-6 text-xs px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition cursor-pointer"
              >
                Send Another Inquiring Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans">
              <h4 className="text-lg font-bold text-slate-800 tracking-tight flex items-center">
                <Mail className="w-5 h-5 text-emerald-800 mr-2" /> Direct Inquiries & Partnerships
              </h4>
              <p className="text-slate-500 text-xs font-sans leading-tight">
                Fill are the fields below to raise support issues, check registrations, or coordinate corporate CSR partnerships.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div>
                  <label className="text-slate-600 text-[11px] font-bold block mb-1">FULL NAME:</label>
                  <input
                    required
                    type="text"
                    disabled={loading}
                    placeholder="e.g. Basavaraj"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-emerald-600 bg-slate-50 text-sm outline-none transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="text-slate-600 text-[11px] font-bold block mb-1">EMAIL ADDRESS:</label>
                  <input
                    required
                    type="email"
                    disabled={loading}
                    placeholder="e.g. basavaraj@gmail.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-emerald-600 bg-slate-50 text-sm outline-none transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Phone */}
                <div>
                  <label className="text-slate-600 text-[11px] font-bold block mb-1">PHONE NUMBER:</label>
                  <input
                    required
                    type="tel"
                    disabled={loading}
                    placeholder="e.g. +91 9876543210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-emerald-600 bg-slate-50 text-sm outline-none transition"
                  />
                </div>

                {/* Role dropdown */}
                <div>
                  <label className="text-slate-600 text-[11px] font-bold block mb-1">YOU ARE INQUIRING AS:</label>
                  <select
                    disabled={loading}
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-emerald-600 bg-slate-50 text-sm outline-none transition"
                  >
                    {roles.map((r, idx) => (
                      <option key={idx} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="text-slate-600 text-[11px] font-bold block mb-1">SUBJECT:</label>
                <input
                  required
                  type="text"
                  disabled={loading}
                  placeholder="e.g. Request support for organic fertilizers or SHG guidance"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-emerald-600 bg-slate-50 text-sm outline-none transition"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-slate-600 text-[11px] font-bold block mb-1">YOUR MESSAGE DETAILS:</label>
                <textarea
                  required
                  rows={4}
                  disabled={loading}
                  placeholder="Describe your situation or query in detail..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-2.5 rounded-lg border border-slate-200 focus:border-emerald-600 bg-slate-50 text-sm outline-none transition"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-950 text-white font-medium text-xs rounded-xl shadow transition cursor-pointer flex items-center justify-center space-x-1"
              >
                {loading ? (
                  <span>Logging your message...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Secure Message</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
