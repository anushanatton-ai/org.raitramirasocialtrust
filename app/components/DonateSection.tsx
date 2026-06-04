"use client";

import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { Heart, Landmark, ShieldCheck, Download, Printer, Coffee, Sparkles, Award, ClipboardCheck } from "lucide-react";

export default function DonateSection() {
  const [pledgeName, setPledgeName] = useState("");
  const [pledgeEmail, setPledgeEmail] = useState("");
  const [customAmount, setCustomAmount] = useState(5000); // INR Preset
  const [pledgeProgram, setPledgeProgram] = useState("Sustainable Agriculture & Agri-Kits");
  const [showCertificate, setShowCertificate] = useState(false);

  const programsMap = [
    {
      id: "agri",
      name: "Sustainable Agriculture & Agri-Kits",
      desc: "Distributes organic climate-resilient seeds & bio-fertilizers, and supports soil health tests for marginal farmers.",
      costMultiplier: 1200, // INR per farmer
      impactLabel: "farmers with organic starter kits"
    },
    {
      id: "edu",
      name: "Rural Youth AI & Digital Literacy",
      desc: "Funds coding classes, basic computer literacy workshops, and AI career guidance for youth in Hubballi libraries.",
      costMultiplier: 1500, // INR per student
      impactLabel: "rural students with computer & AI tech labs"
    },
    {
      id: "shg",
      name: "Women SHG Seed Funds",
      desc: "Provides self-help formulation packages, handloom tools, and basic financial literacy kits for micro-businesses.",
      costMultiplier: 5000, // INR per SHG formulation
      impactLabel: "complete women Self-Help Groups formed"
    },
    {
      id: "health",
      name: "Rural Preventive Health Camps",
      desc: "Funds medical testing equipment, doctor travel, and nutritional supplements for elder/child health initiatives.",
      costMultiplier: 600, // INR per patient
      impactLabel: "marginalised patients treated at free medical camps"
    }
  ];

  const currentProg = programsMap.find((p) => p.name === pledgeProgram) || programsMap[0];
  const totalGrassrootsImpact = Math.max(1, Math.floor(customAmount / currentProg.costMultiplier));

  const handlePrint = () => {
    window.print();
  };

  const handleGenerateCertificate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pledgeName.trim() || !pledgeEmail.trim()) return;
    setShowCertificate(true);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Visual left panel: Impact metrics & Presets */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-100">
          <span className="text-emerald-800 text-xs font-bold uppercase tracking-widest bg-emerald-100/60 px-3 py-1 rounded-full">
            80G Approved NGO
          </span>
          <h3 className="text-2xl font-bold font-sans text-slate-800 mt-3 tracking-tight">
            Uplift Rural Communities & Support Families
          </h3>
          <p className="text-slate-600 font-sans text-sm mt-2 leading-relaxed">
            Raita Mitra Social Trust (R) is provisionally approved under 
            <span className="font-semibold text-emerald-800"> Section 80G of the Income Tax Act 1961</span> (Provisional Approval Valid AY 2024-25 to 2026-27), ensuring that offline domestic contributions receive high-value tax exemption.
          </p>
        </div>

        {/* Impact Slider Simulator */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
            <Heart className="w-4 h-4 text-emerald-600 fill-emerald-600 animate-pulse" />
            <span className="uppercase tracking-wider">Dynamic Pledge Simulator</span>
          </div>
          <h4 className="text-lg font-bold text-slate-800 font-sans">
            Choose Your Pledge Area & Custom Sum
          </h4>
          
          {/* Support Area Dropdown */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600">Focus Program to Fund:</label>
            <select
              value={pledgeProgram}
              onChange={(e) => {
                setPledgeProgram(e.target.value);
                setShowCertificate(false);
              }}
              className="w-full text-sm font-sans p-3 rounded-xl border border-slate-200 outline-none focus:border-emerald-600 bg-white"
            >
              {programsMap.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-gray-500 italic mt-1 font-sans">{currentProg.desc}</p>
          </div>

          {/* Preset Buttons */}
          <div className="grid grid-cols-4 gap-2.5 pt-1">
            {[1000, 3000, 5000, 10000].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  setCustomAmount(amt);
                  setShowCertificate(false);
                }}
                className={`py-2 px-1 text-xs font-semibold font-mono rounded-lg transition border cursor-pointer ${
                  customAmount === amt
                    ? "bg-emerald-800 border-emerald-800 text-white shadow"
                    : "bg-slate-50 border-slate-200 hover:bg-slate-100 text-slate-700"
                }`}
              >
                ₹{amt.toLocaleString()}
              </button>
            ))}
          </div>

          {/* Free-form range slider */}
          <div className="space-y-1 pt-2">
            <div className="flex justify-between text-xs text-slate-500 font-mono font-medium">
              <span>Min Pledge (₹500)</span>
              <span className="text-emerald-800 font-bold text-sm">₹{customAmount.toLocaleString("en-IN")}</span>
              <span>Max (₹50,000)</span>
            </div>
            <input
              type="range"
              min="500"
              max="50000"
              step="500"
              value={customAmount}
              onChange={(e) => {
                setCustomAmount(Number(e.target.value));
                setShowCertificate(false);
              }}
              className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-800"
            />
          </div>

          {/* Dynamic Impact Statement display */}
          <div className="bg-emerald-800/5 p-4 rounded-xl border border-emerald-800/10 flex items-center space-x-4">
            <div className="bg-emerald-800 text-white rounded-full p-2.5 flex-shrink-0">
              <Sparkles className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-widest text-emerald-800 font-bold font-mono">Calculated Impact</p>
              <p className="text-sm font-sans font-medium text-slate-800 mt-0.5 leading-snug">
                Your pledge of <span className="font-bold text-emerald-800">₹{customAmount.toLocaleString("en-IN")}</span> will empower approximately:
              </p>
              <p className="text-base text-slate-900 font-bold font-sans mt-0.5">
                🎯 {totalGrassrootsImpact} {currentProg.impactLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Settlement Account Details */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
              <Landmark className="w-4.5 h-4.5" />
              <span className="uppercase tracking-wide font-mono">Official Banking Settlement</span>
            </div>
            <span className="text-[10px] font-mono border border-slate-700 text-slate-400 rounded px-2 py-0.5 uppercase">
              NEFT / RTGS / IMPS
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono pt-1">
            <div className="border border-slate-800 p-3 rounded-lg bg-slate-950/40">
              <span className="text-slate-400 block uppercase tracking-wider text-[10px]">Beneficiary Name:</span>
              <span className="text-slate-200 font-bold text-sm block mt-1">RAITA MITRA SOCIAL TRUST (R)</span>
            </div>
            <div className="border border-slate-800 p-3 rounded-lg bg-slate-950/40">
              <span className="text-slate-400 block uppercase tracking-wider text-[10px]">Bank Partner Name:</span>
              <span className="text-slate-200 font-bold text-sm block mt-1">State Bank of India (SBI)</span>
            </div>
            <div className="border border-slate-800 p-3 rounded-lg bg-slate-950/40">
              <span className="text-slate-400 block uppercase tracking-wider text-[10px]">Current Account No:</span>
              <span className="text-slate-200 font-bold text-sm block mt-1 tracking-widest">41258930472</span>
            </div>
            <div className="border border-slate-800 p-3 rounded-lg bg-slate-950/40">
              <span className="text-slate-400 block uppercase tracking-wider text-[10px]">IFSC Code:</span>
              <span className="text-slate-200 font-bold text-sm block mt-1 tracking-wider">SBIN0020811</span>
            </div>
          </div>

          <div className="border border-slate-800 p-3.5 rounded-lg bg-slate-950/40 text-xs text-slate-300 space-y-2 leading-relaxed">
            <div className="flex items-center space-x-1.5 text-amber-300 font-bold font-sans">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span>Governance & Transparent Reconciliation</span>
            </div>
            <p className="font-sans text-slate-400 text-[11px]">
              Every transfer is reconciled by our compliant trust secretariat. Please forward your payment receipt details along with your PAN number to <span className="text-amber-400 font-semibold font-mono">raitamitrasocialtrust@gmail.com</span> to receive a registered Section 80G receipt for auditing.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive pledge certificate form panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
              <Award className="w-5 h-5 text-emerald-700" />
              <span className="uppercase tracking-wider">Honour Certificate Generator</span>
            </div>
            <p className="text-slate-600 font-sans text-xs leading-relaxed">
              Generate a printable customized **Certificate of Pledge** to showcase your commitment or share your support with your colleagues.
            </p>

            <form onSubmit={handleGenerateCertificate} className="space-y-3 pt-1">
              <div>
                <label className="text-slate-600 text-[11px] font-bold block mb-1">YOUR FULL NAME:</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Anand Gowda"
                  value={pledgeName}
                  onChange={(e) => {
                    setPledgeName(e.target.value);
                    setShowCertificate(false);
                  }}
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-sm focus:border-emerald-600 bg-slate-50 outline-none"
                />
              </div>

              <div>
                <label className="text-slate-600 text-[11px] font-bold block mb-1">EMAIL ADDRESS:</label>
                <input
                  required
                  type="email"
                  placeholder="e.g. anand@email.com"
                  value={pledgeEmail}
                  onChange={(e) => {
                    setPledgeEmail(e.target.value);
                    setShowCertificate(false);
                  }}
                  className="w-full p-2.5 rounded-lg border border-slate-200 text-sm focus:border-emerald-600 bg-slate-50 outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={!pledgeName.trim() || !pledgeEmail.trim()}
                className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 disabled:opacity-40 text-white font-medium text-xs rounded-xl shadow transition cursor-pointer flex items-center justify-center space-x-1"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Create Pledge Certificate</span>
              </button>
            </form>
          </div>

          {/* Interactive certificate visual representation */}
          {showCertificate && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mt-6 border-[3px] border-amber-200 p-5 rounded-xl bg-orange-50/20 text-center relative overflow-hidden flex flex-col justify-between"
              id="pledge-certificate-panel"
            >
              {/* Background emblem stamp watermark */}
              <div className="absolute right-[-20px] bottom-[-20px] w-28 h-28 opacity-5 select-none pointer-events-none">
                <Heart className="w-24 h-24 fill-emerald-800" />
              </div>

              <div className="space-y-4">
                <div className="flex flex-col items-center">
                  <span className="text-[10px] font-bold font-mono tracking-widest text-amber-700 uppercase">
                    Raita Mitra Social Trust®
                  </span>
                  <p className="text-[10px] text-gray-500 font-sans italic">Hubballi, Karnataka</p>
                  <div className="w-10 h-0.5 bg-amber-200 my-2"></div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] tracking-widest text-emerald-800 font-semibold block uppercase">
                    PLEDGE CERTIFICATE OF COMPASSION
                  </span>
                  <p className="text-xs text-slate-500 italic">This Certificate of Recognition is proudly presented to</p>
                  <p className="text-lg font-bold text-slate-800 font-sans tracking-tight border-b border-dashed border-slate-300 inline-block px-4 pb-0.5">
                    {pledgeName}
                  </p>
                </div>

                <div className="text-[11px] text-slate-600 leading-relaxed font-sans px-2">
                  for pledging a provisional sum of{" "}
                  <span className="font-bold text-emerald-800 font-mono">₹{customAmount.toLocaleString("en-IN")}</span> towards{" "}
                  <span className="font-semibold text-slate-800">{pledgeProgram}</span> to uplift communities across Karnataka, facilitating vital aid and progress.
                </div>

                <div className="grid grid-cols-2 gap-4 text-[9px] pt-2 border-t border-slate-200/50 text-slate-500 font-mono">
                  <div className="text-left leading-normal">
                    <span className="block text-slate-400">Pledge Date:</span>
                    <span className="text-slate-600 font-semibold">{new Date().toLocaleDateString("en-IN")}</span>
                  </div>
                  <div className="text-right leading-normal">
                    <span className="block text-slate-400">CSR Identifier:</span>
                    <span className="text-slate-600 font-semibold font-mono uppercase">CSR00059487</span>
                  </div>
                </div>
              </div>

              {/* Printable triggers */}
              <div className="mt-4 flex items-center justify-center space-x-2 border-t border-slate-200/60 pt-3">
                <button
                  onClick={handlePrint}
                  className="bg-emerald-800 hover:bg-emerald-950 text-white font-semibold text-[11px] py-1.5 px-3.5 rounded-lg flex items-center space-x-1 cursor-pointer transition shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Certificate</span>
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
