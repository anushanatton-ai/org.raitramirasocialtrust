"use client";

import React from "react";
import { ShieldCheck, FileText, CheckCircle, Scale, Info, Award } from "lucide-react";

export default function Compliance() {
  const legalData = [
    {
      label: "Type of Organization",
      value: "Public Charitable Trust",
      extra: "Registered under Indian Trusts Act, 1882",
      badge: "Govt Certified"
    },
    {
      label: "State & Place of Origin",
      value: "Karnataka State (Hubballi Chapter)",
      extra: "Headquarters located on Gokul Road, Hubballi",
      badge: "Hubballi HQ"
    },
    {
      label: "Official Registration No.",
      value: "HBL-4-00006-2021-22",
      extra: "Registered in the sub-registrar office in 2021",
      badge: "Fully Registered"
    },
    {
      label: "Permanent Account Number (PAN)",
      value: "AAETR3286K",
      extra: "Indian Income Tax Department identification for Trusts",
      badge: "Tax Audited"
    },
    {
      label: "NGO Darpan ID",
      value: "KA/2023/0342549",
      extra: "Verified under the central NITI Aayog NID registry",
      badge: "NITI Aayog Portal"
    },
    {
      label: "Ministry of Corporate Affairs MCA CSR No.",
      value: "CSR00059487",
      extra: "Registered for CSR fund allocation from commercial corporates",
      badge: "CSR Verified"
    },
    {
      label: "Section 80G Provisional Approval",
      value: "Valid AY 2024-25 to 2026-27",
      extra: "Provides 50% income-tax deductions on legitimate offline donations",
      badge: "50% Tax Deduction"
    }
  ];

  return (
    <div className="space-y-8 font-sans">
      {/* Intro compliance statement */}
      <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-700" />
            <span className="uppercase tracking-wider font-mono">Transparency Core Benchmark</span>
          </div>
          <h4 className="text-xl font-bold text-slate-800 tracking-tight font-sans">
            Registered and Fully Compliant NGO Darpan Trust
          </h4>
          <p className="text-slate-600 text-xs leading-relaxed font-sans">
            Raita Mitra Social Trust (R) upholds strict fiduciary standards. Under NITI Aayog portal
            rules and the Ministry of Corporate Affairs regulations, we publish our auditing indices to
            ensure pristine governance, community access, and full tax benefits for our corporate partners.
          </p>
        </div>

        <div className="flex-shrink-0 grid grid-cols-2 gap-3 max-w-sm w-full md:w-auto font-mono text-[10px] text-slate-500">
          <div className="p-3 rounded-xl bg-white border border-emerald-100 text-center space-y-1">
            <CheckCircle className="w-4 h-4 text-emerald-600 mx-auto" />
            <span className="font-bold text-slate-700 block uppercase">NITI AAYOG</span>
            <span className="text-emerald-700 font-semibold uppercase text-[9px]">VERIFIED</span>
          </div>
          <div className="p-3 rounded-xl bg-white border border-emerald-100 text-center space-y-1">
            <Award className="w-4 h-4 text-emerald-600 mx-auto" />
            <span className="font-bold text-slate-700 block uppercase">CSR INDIA</span>
            <span className="text-emerald-700 font-semibold uppercase text-[9px]">APPROVED</span>
          </div>
        </div>
      </div>

      {/* Audited credential image banner */}
      <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col md:flex-row items-center gap-6 p-4">
        <div className="w-full md:w-56 h-36 relative rounded-xl overflow-hidden flex-shrink-0 bg-slate-50 border border-slate-100">
          <img
            src="https://picsum.photos/seed/legal-compliance/600/400"
            alt="Audited ledger documentation"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="space-y-1.5 flex-grow">
          <span className="text-[10px] font-bold font-mono text-emerald-800 uppercase tracking-widest block">Audit Integrity</span>
          <h5 className="font-bold text-slate-800 tracking-tight text-sm font-sans">Official Verification & Transparency Indexes</h5>
          <p className="text-xs text-slate-500 leading-relaxed font-sans">
            Our constitutional trusts documentation, PAN records, and annual compliance files are synchronized with NITI Aayog guidelines. Corporate and individual advisors can verify the official filings in direct transparency records matching central govt registers.
          </p>
        </div>
      </div>

      {/* Grid of compliance certifications */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2 text-sm font-bold font-mono">
            <FileText className="w-4.5 h-4.5 text-amber-400" />
            <span className="uppercase tracking-wider">Audit & Registration Master Register</span>
          </div>
          <span className="bg-emerald-800/80 text-[10px] text-emerald-100 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
            Active Status
          </span>
        </div>

        <div className="divide-y divide-slate-100">
          {legalData.map((item, idx) => (
            <div
              key={idx}
              className="px-6 py-4.5 hover:bg-slate-50/40 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1 text-left">
                <span className="text-[11px] font-bold font-mono text-slate-400 uppercase tracking-widest block">
                  {item.label}
                </span>
                <span className="text-sm font-bold text-slate-800 block tracking-tight font-sans">
                  {item.value}
                </span>
                <p className="text-xs text-slate-500 leading-normal font-sans">
                  {item.extra}
                </p>
              </div>

              <div className="flex-shrink-0 self-start md:self-auto">
                <span className="text-[10px] font-bold font-mono bg-emerald-50 text-emerald-800 border border-emerald-100 rounded-lg px-3 py-1 block whitespace-nowrap text-center">
                  ✨ {item.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Operational guidelines and coverage */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs font-mono">
            <Scale className="w-4 h-4" />
            <span className="uppercase tracking-wider">Section 80G Tax Exclusion Details</span>
          </div>
          <h5 className="text-sm font-bold text-slate-800 tracking-tight font-sans">
            How Corporate & Voluntary Donors Benefit
          </h5>
          <p className="text-xs text-slate-600 leading-relaxed font-sans">
            Donors who write electronic fund transfers matching Raita Mitra Social Trust accounts under SBI (SBIN0020811) are legally eligible to claim a **50% deduction of their contributed pledge size** under Section 80G rules, provided they have a valid Indian citizenship certificate (PAN card matching). A verified digital audit index is emailed to partners instantly upon transaction clearance.
          </p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs font-mono">
            <Info className="w-4 h-4" />
            <span className="uppercase tracking-wider">Operational Area & Municipal Scope</span>
          </div>
          <h5 className="text-sm font-bold text-slate-800 tracking-tight font-sans">
            Our Active Geographical Districts
          </h5>
          <p className="text-xs text-slate-600 leading-relaxed font-sans">
            Raita Mitra Social Trust (R) primarily operates across multiple administrative divisions in the state of
            <span className="font-semibold text-emerald-800"> Karnataka, India</span>. Special focus clusters and active field offices exist in the districts of **Dharwad, Belagavi, Haveri, Raichur, Koppal**, and nearby agrarian municipal sub-regions.
          </p>
        </div>
      </div>
    </div>
  );
}
