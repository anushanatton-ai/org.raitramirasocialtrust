"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FocusAreas from "./components/FocusAreas";
import Compliance from "./components/Compliance";
import AIChatAdvisor from "./components/AIChatAdvisor";
import DonateSection from "./components/DonateSection";
import ContactForm from "./components/ContactForm";
import Gallery from "./components/Gallery";

import {
  Sprout,
  Users,
  GraduationCap,
  Heart,
  ShieldCheck,
  TrendingUp,
  Award,
  Globe,
  ArrowRight,
  ChevronRight,
  BookOpen,
  MapPin,
  Clock,
  Sparkles
} from "lucide-react";

export default function HomeView() {
  const [activeTab, setActiveTab] = useState<string>("home");

  // Summary Metrics
  const summaryKPIs = [
    {
      label: "Empowered Farmers",
      value: "1,200+",
      desc: "Provided with organic kits & soil tests",
      icon: Sprout,
      color: "text-emerald-700 bg-emerald-50 border-emerald-100"
    },
    {
      label: "Rural Youth Trained",
      value: "450+",
      desc: "Trained in AI, Coding & digital basics",
      icon: GraduationCap,
      color: "text-blue-700 bg-blue-50 border-blue-100"
    },
    {
      label: "Women Supported",
      value: "50+ SHGs",
      desc: "Formed Self-Help Groups with bank links",
      icon: Users,
      color: "text-purple-700 bg-purple-50 border-purple-100"
    },
    {
      label: "Tax Deductions",
      value: "50% Savings",
      desc: "Eligible under provisional Sec 80G",
      icon: ShieldCheck,
      color: "text-amber-700 bg-amber-50 border-amber-100"
    }
  ];

  const whySupportReasons = [
    {
      title: "Registered & Compliant Organization",
      desc: "Registered under the Indian Trusts Act, 1882. Listed under Central NITI Aayog NGO Darpan and eligible for corporate CSR.",
      icon: ShieldCheck,
      color: "border-emerald-100 bg-emerald-50/20"
    },
    {
      title: "Transparent Fiduciary Governance",
      desc: "Subject to complete auditing registries. We provide full provisional 80G compliance tax receipts for all legal domestic transfers.",
      icon: Award,
      color: "border-amber-100 bg-amber-50/20"
    },
    {
      title: "Grassroots Community Centric",
      desc: "Direct operational presence. We work natively with local farmers, gram panchayats, and rural classrooms in multiple Karnataka districts.",
      icon: Globe,
      color: "border-blue-100 bg-blue-50/20"
    },
    {
      title: "Long-term Sustainable Solutions",
      desc: "We focus on real skill transfer - enabling farmers to conserve soil and youth to learn globally competitive high-tech careers.",
      icon: TrendingUp,
      color: "border-purple-100 bg-purple-50/20"
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50/30">
      {/* Dynamic Header / Navigation bar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Container */}
      <main className="flex-grow">
        
        {/* Dynamic Interactive Hero Banner */}
        <section className="relative overflow-hidden py-16 md:py-24 text-white text-center min-h-[360px] flex items-center">
          {/* Real-world Operation background image under deep overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://picsum.photos/seed/karnataka-hero/1600/600"
              alt="Grassroots rural development"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Deep elegant overlay to guarantee complete typographic readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-slate-955/80 via-emerald-950/90 to-emerald-900/85" />
          </div>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 relative z-10 font-sans">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center space-x-2 bg-white/10 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-sm text-xs text-amber-300 font-semibold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Registered under Indian Trusts Act, 1882</span>
            </motion.div>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight font-display"
            >
              Empowering Farmers, <br className="hidden sm:inline" /> Strengthening Rural Communities
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="text-emerald-100 text-sm md:text-base max-w-2xl mx-auto leading-relaxed"
            >
              We design sustainable livelihoods, deliver advanced emerging tech & AI skills training, protect soils, and support rural families across Karnataka. Join us in cultivating change.
            </motion.p>

            {/* Global CTA buttons */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="pt-4 flex flex-wrap justify-center gap-3"
            >
              <button
                onClick={() => setActiveTab("donate")}
                className="px-6 py-3 bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs rounded-xl shadow transition cursor-pointer flex items-center space-x-1.5"
              >
                <span>Support Our Cause</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActiveTab("ai")}
                className="px-6 py-3 bg-emerald-700/60 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl border border-white/20 transition cursor-pointer flex items-center space-x-1.5"
              >
                <span>Ask Sahaaya AI Advisor</span>
              </button>
            </motion.div>
          </div>
        </section>

        {/* Tab-driven Content Section Router */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <AnimatePresence mode="wait">
            
            {/* TAB: HOME VIEW */}
            {activeTab === "home" && (
              <motion.div
                key="home-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-16"
              >
                {/* 1. Statistics Cards Counter banner */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {summaryKPIs.map((kpi, idx) => {
                    const IconComp = kpi.icon;
                    return (
                      <div
                        key={idx}
                        className={`p-5 rounded-2xl border bg-white shadow-sm flex items-start space-x-4`}
                      >
                        <div className={`p-3 rounded-xl border ${kpi.color} flex-shrink-0`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="space-y-1">
                          <span className="text-2xl font-extrabold text-slate-800 tracking-tight font-display">
                            {kpi.value}
                          </span>
                          <span className="text-xs font-bold font-sans text-slate-700 block tracking-tight">
                            {kpi.label}
                          </span>
                          <p className="text-[11px] text-slate-500 font-sans leading-tight">
                            {kpi.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* 2. Welcome Intro & Vision/Mission split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                  
                  {/* Introduction (Col span 7) */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-1.5">
                      <span className="text-emerald-800 text-xs font-bold uppercase tracking-widest font-mono">
                        Welcome to Raita Mitra
                      </span>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 tracking-tight font-display">
                        Building Self-Reliant Rural Livelihoods
                      </h2>
                    </div>

                    <div className="text-slate-600 space-y-4 text-sm leading-relaxed font-sans">
                      <p>
                        <strong>Raita Mitra Social Trust (R)</strong> is an Indian grassroots non-profit development agency dedicated to the socio-economic empowerment of marginal farmers, agricultural families, women cooperatives, and underserved youth across Karnataka.
                      </p>
                      <p>
                        Established in 2021 with headquarters in Hubballi, Karnataka, our work integrates traditional agrarian wisdom with forward-looking vocational skill modules. We work with local self-governing gram panchayats, technical academies, and healthcare professionals to formulate long-term resilient networks.
                      </p>
                      <p>
                        Through hands-on practical programs, agricultural input aid, technology blockages, and healthcare centers, we work systematically to bridge the developmental gaps between urban systems and rural village potentials.
                      </p>
                    </div>

                    <div className="pt-2 flex">
                      <button
                        onClick={() => setActiveTab("focus")}
                        className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center space-x-1 cursor-pointer group transition"
                      >
                        <span>Explore Our Focus Areas & Programs</span>
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  {/* Vision & Mission panels (Col span 5) */}
                  <div className="lg:col-span-5 space-y-6">
                    
                    {/* Vision Panel */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-100 col-span-1 space-y-3 shadow-sm">
                      <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs uppercase tracking-wider font-mono">
                        <BookOpen className="w-4 h-4 text-emerald-700" />
                        <span>Our Vision</span>
                      </div>
                      <p className="text-slate-700 font-sans text-sm font-semibold tracking-tight leading-snug">
                        &ldquo;To build self-reliant rural communities by empowering farmers, enhancing livelihoods, and enabling equal access to education, healthcare, and opportunities.&rdquo;
                      </p>
                    </div>

                    {/* Mission Panel */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 col-span-1 space-y-3 shadow-sm">
                      <div className="flex items-center space-x-2 text-blue-800 font-bold text-xs uppercase tracking-wider font-mono">
                        <Globe className="w-4 h-4 text-blue-700" />
                        <span>Our Mission</span>
                      </div>
                      <p className="text-slate-700 font-sans text-xs leading-relaxed">
                        To support farmers and rural families through sustainable development initiatives, livelihood programs, skill training, and community development activities that promote economic growth, social equity, and environmental responsibility.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Dynamic Home trust banner image callout */}
                <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden shadow-sm border border-slate-100 ring-1 ring-slate-900/5">
                  <img
                    src="https://picsum.photos/seed/rural-karnataka/1200/500"
                    alt="Rural Community Development Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-slate-900/50 flex flex-col justify-end p-6 md:p-8">
                    <span className="text-amber-300 font-mono text-[10px] font-bold uppercase tracking-widest">Empowering Karnataka Coordinates</span>
                    <h4 className="text-white text-base md:text-lg font-bold font-sans tracking-tight leading-snug max-w-2xl mt-1">
                      Collaborative Social Action &amp; Transparent Governance Delivered directly to Hubballi Clusters
                    </h4>
                  </div>
                </div>

                {/* 3. Why Support Us grid */}
                <div className="space-y-8 pt-4">
                  <div className="text-center space-y-2 max-w-xl mx-auto">
                    <span className="text-emerald-800 text-xs font-bold uppercase tracking-widest font-mono">
                      Institutional Benchmarks
                    </span>
                    <h3 className="text-2xl font-extrabold text-slate-800 tracking-tight font-display">
                      Why Support Raita Mitra Social Trust?
                    </h3>
                    <p className="text-xs text-slate-500 font-sans leading-relaxed">
                      We offer fully compliant donor settlements, grassroots accountability, and high-impact long-term outcomes to all civic contributors.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {whySupportReasons.map((reason, idx) => {
                      const IconComponent = reason.icon;
                      return (
                        <div
                          key={idx}
                          className={`p-6 rounded-2xl border ${reason.color} flex items-start space-x-4`}
                        >
                          <div className="bg-white border p-2.5 rounded-xl text-emerald-800 shadow-sm flex-shrink-0 mt-0.5">
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div className="space-y-1">
                            <h4 className="text-sm font-bold text-slate-800 font-sans tracking-tight">
                              {reason.title}
                            </h4>
                            <p className="text-xs text-slate-600 font-sans leading-relaxed">
                              {reason.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 4. Contact Coordinate highlight strip */}
                <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm border border-slate-800 font-sans">
                  <div className="max-w-xl space-y-2">
                    <span className="bg-emerald-800/80 text-[10px] text-emerald-100 font-mono font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                      Located in Hubballi, Karnataka
                    </span>
                    <h4 className="text-lg font-bold font-sans text-slate-100 tracking-tight">
                      Visit Our Central Field Office Coordinates
                    </h4>
                    <p className="text-slate-400 text-xs leading-relaxed font-sans">
                      Our registered desk is stationed at Office #37, First Floor, Pride Icon building on Gokul Road, Hubballi. Visit us to coordinate support issues or CSR audits in person.
                    </p>
                  </div>

                  <div className="flex-shrink-0 flex gap-2">
                    <button
                      onClick={() => setActiveTab("contact")}
                      className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 font-semibold text-xs rounded-xl shadow transition cursor-pointer"
                    >
                      Office Map Directions
                    </button>
                    <button
                      onClick={() => setActiveTab("legal")}
                      className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 border border-emerald-700/30 font-semibold text-xs text-white rounded-xl shadow transition cursor-pointer"
                    >
                      Audit Registries
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: FOCUS AREAS VIEW */}
            {activeTab === "focus" && (
              <motion.div
                key="focus-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Visual Header Banner */}
                <div className="relative h-44 md:h-56 rounded-3xl overflow-hidden shadow-sm border border-slate-100 ring-1 ring-slate-900/5">
                  <img
                    src="https://picsum.photos/seed/cropgrowth/1200/350"
                    alt="Sustainable Agriculture & Progress Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-emerald-950/75 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <span className="text-amber-300 font-mono text-[10px] font-bold uppercase tracking-widest">Uplifting Communities</span>
                    <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
                      Our Programmatic Focus Areas
                    </h2>
                    <p className="text-emerald-100/90 text-xs font-sans leading-relaxed max-w-xl mt-1.5">
                      Click through the distinct focus dimensions on the left to review key support methods, active programs, and targeted social impact milestones.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <FocusAreas />
                </div>
              </motion.div>
            )}

            {/* TAB: GALLERY & MEDIA */}
            {activeTab === "gallery" && (
              <motion.div
                key="gallery-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Visual Header Banner */}
                <div className="relative h-44 md:h-56 rounded-3xl overflow-hidden shadow-sm border border-slate-100 ring-1 ring-slate-900/5">
                  <img
                    src="https://picsum.photos/seed/camerashot/1200/350"
                    alt="Media & Field Operations Gallery Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-emerald-950/75 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <span className="text-amber-300 font-mono text-[10px] font-bold uppercase tracking-widest">Operational Transparency</span>
                    <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
                      Media & Field Operations Gallery
                    </h2>
                    <p className="text-emerald-100/90 text-xs font-sans leading-relaxed max-w-xl mt-1.5">
                      Browse our photo documentation of ongoing grassroots development and active implementation coordinates across Karnataka.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Gallery />
                </div>
              </motion.div>
            )}

            {/* TAB: COMPLIANCE VIEW */}
            {activeTab === "legal" && (
              <motion.div
                key="legal-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Visual Header Banner */}
                <div className="relative h-44 md:h-56 rounded-3xl overflow-hidden shadow-sm border border-slate-100 ring-1 ring-slate-900/5">
                  <img
                    src="https://picsum.photos/seed/ledgerwork/1200/350"
                    alt="Legal & Compliance Registry Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-emerald-950/75 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <span className="text-amber-300 font-mono text-[10px] font-bold uppercase tracking-widest">Fiduciary Transparency</span>
                    <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
                      Legal & Compliance Registry
                    </h2>
                    <p className="text-emerald-100/90 text-xs font-sans leading-relaxed max-w-xl mt-1.5">
                      Review verified NGO Darpan ID listings, Central Govt PAN registrations, provisional 80G tax clearance codes, and organizational classifications.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Compliance />
                </div>
              </motion.div>
            )}

            {/* TAB: AI CHAT ADVISOR */}
            {activeTab === "ai" && (
              <motion.div
                key="ai-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Visual Header Banner */}
                <div className="relative h-44 md:h-56 rounded-3xl overflow-hidden shadow-sm border border-slate-100 ring-1 ring-slate-900/5">
                  <img
                    src="https://picsum.photos/seed/techlab/1200/350"
                    alt="Sahaaya AI Agri-Edu Advisor Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-emerald-950/75 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <span className="text-amber-300 font-mono text-[10px] font-bold uppercase tracking-widest">Karnataka Localized Guidance</span>
                    <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
                      Sahaaya AI Agri-Edu Advisor
                    </h2>
                    <p className="text-emerald-100/90 text-xs font-sans leading-relaxed max-w-xl mt-1.5">
                      Consult our dedicated multilingual AI assistant regarding organic soil care, formulating women Self-Help Groups (SHGs), AI computer lab registrations, or donation tax details.
                    </p>
                  </div>
                </div>

                <div className="pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8">
                    <AIChatAdvisor />
                  </div>
                  <div className="lg:col-span-4 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm flex flex-col">
                      <div className="relative h-48 bg-slate-100 leading-none block">
                        <img
                          src="https://picsum.photos/seed/digital-lab/400/300"
                          alt="Digital Training Lab"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 space-y-3">
                        <span className="text-[10px] font-bold font-mono text-emerald-800 uppercase tracking-widest block">Rural Technology Centers</span>
                        <h4 className="text-sm font-bold text-slate-800 font-sans tracking-tight">AI & Python Labs for Youths</h4>
                        <p className="text-xs text-slate-500 leading-relaxed font-sans">
                          Through our specialized classrooms, students learn globally-competitive skills including web engineering, visual blocks, coding logic, and algorithmic tools. Conserving resource-poor students and preparing them for competitive options is our primary directive.
                        </p>
                      </div>
                    </div>

                    <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100 text-slate-800 space-y-3">
                      <div className="flex items-center space-x-2 text-emerald-800 font-bold text-xs font-mono uppercase tracking-wider">
                        <Sparkles className="w-4 h-4 text-emerald-700 animate-pulse" />
                        <span>Agri-Sahaaya Engine Guidance</span>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-normal font-sans">
                        Sahaaya uses a calibrated server-side LLM backend configured with localized knowledge matrices including standard soil parameters, SHG procedures, financial literacy benchmarks, and 80G tax rules.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB: CONTACT US */}
            {activeTab === "contact" && (
              <motion.div
                key="contact-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Visual Header Banner */}
                <div className="relative h-44 md:h-56 rounded-3xl overflow-hidden shadow-sm border border-slate-100 ring-1 ring-slate-900/5">
                  <img
                    src="https://picsum.photos/seed/officedesk/1200/350"
                    alt="Contact Our Support Secretariat Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-emerald-950/75 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <span className="text-amber-300 font-mono text-[10px] font-bold uppercase tracking-widest">Direct Interaction</span>
                    <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
                      Contact Our Support Secretariat
                    </h2>
                    <p className="text-emerald-100/90 text-xs font-sans leading-relaxed max-w-xl mt-1.5">
                      Submit local support inquiries directly, find call desk numbers (+91-7676376221), or audit our registered Gokul Road Hubballi HQ coordinates via our interactive simulation map.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <ContactForm />
                </div>
              </motion.div>
            )}

            {/* TAB: DONATE / SUPPORT */}
            {activeTab === "donate" && (
              <motion.div
                key="donate-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-8"
              >
                {/* Visual Header Banner */}
                <div className="relative h-44 md:h-56 rounded-3xl overflow-hidden shadow-sm border border-slate-100 ring-1 ring-slate-900/5">
                  <img
                    src="https://picsum.photos/seed/charityhands/1200/350"
                    alt="Support Our Programs & Campaigns Banner"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-emerald-950/75 to-transparent flex flex-col justify-end p-6 md:p-8">
                    <span className="text-amber-300 font-mono text-[10px] font-bold uppercase tracking-widest">Tax Beneficial Pledges</span>
                    <h2 className="text-xl md:text-3xl font-extrabold text-white tracking-tight font-display mt-1">
                      Support Our Programs & Campaigns
                    </h2>
                    <p className="text-emerald-100/90 text-xs font-sans leading-relaxed max-w-xl mt-1.5">
                      Simulate your contribution impact on-the-fly, secure official banking settlement routing details, and print a custom pledge certificate acknowledging your solidarity with Karnataka&rsquo;s rural core.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <DonateSection />
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </section>
      </main>

      {/* Corporate Legal Footer */}
      <Footer setActiveTab={setActiveTab} activeTab={activeTab} />
    </div>
  );
}
