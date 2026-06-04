"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sprout, GraduationCap, Users, Heart, Leaf, Briefcase, ChevronRight, ArrowRight } from "lucide-react";

interface FocusAreaItem {
  id: string;
  title: string;
  icon: any;
  bulletColor: string;
  imageSeed: string;
  pills: string[];
  bullets: string[];
  impactFocus: string;
  bgHex: string;
  textHex: string;
  description: string;
}

export default function FocusAreas() {
  const [selectedAreaId, setSelectedAreaId] = useState<string>("agri");

  const focusAreasList: FocusAreaItem[] = [
    {
      id: "agri",
      title: "Sustainable Agriculture & Farmer Support",
      icon: Sprout,
      bulletColor: "bg-emerald-500",
      imageSeed: "farming-dharwad",
      pills: ["Climate-Resilient Crops", "Soil Productivity", "Farmer Training", "Organic Kits"],
      bullets: [
        "Delivering organic start kits (organic climate-resilient green seeds, bio-fertilizers) to marginal farmers across Dharwad, Belagavi and Haveri blocks.",
        "Demonstrating hands-on soil health testing, micro-nutrients parameter evaluation, and pH level corrections to prevent soil degradation.",
        "Formulating real-time agrarian advisories on crop-rotation, organic weed management, and sustainable rain-fed agriculture practices.",
        "Facilitating cooperative seed-swaps and direct-to-market crop listings to avoid predatory middlemen pricing models.",
        "Providing dedicated guidance on vermicompost harvesting pits setup and natural biopesticides fabrication at the village panchayat level."
      ],
      impactFocus: "Increasing annual farmer margins by 35%, cutting down chemical fertilizer expenses, and securing multi-crop yield resilience.",
      bgHex: "from-emerald-50 to-green-50",
      textHex: "text-emerald-800",
      description: "Our core agrarian initiative works strictly on-the-ground to uplift marginal crop owners. By combining ancient soil-preservation wisdom with modern scientific crop rotation, we safeguard farming futures in rain-scarce districts."
    },
    {
      id: "edu",
      title: "Education, Digital & AI Skill Development",
      icon: GraduationCap,
      bulletColor: "bg-blue-500",
      imageSeed: "computer-lab-hubballi",
      pills: ["AI Concepts", "Coding Workshops", "Career Employability", "Student Labs"],
      bullets: [
        "Hosting dedicated rural computer labs loaded with learning utilities, visual programming simulators, and foundational operating systems tutorials.",
        "Teaching python logic, algorithmic layout, and web design interfaces to high-school students through volunteer technical mentors.",
        "Hosting generative AI prompt design guidance, helping local youngsters interface with LLMs for educational research and copywriting.",
        "Sponsoring scholar stipends and study materials for high-performing secondary sector students from backward rural families.",
        "Conducting direct English-speaking proficiency, cv formatting, and mock career interviews training for regional job seekers."
      ],
      impactFocus: "Uplifting semi-urban and village youth with robust, state-of-the-art technological skillsets suitable for modern global services.",
      bgHex: "from-blue-50 to-indigo-50",
      textHex: "text-blue-800",
      description: "By creating localized rural tech labs, we bridge the stark digital gap between city blocks and rural zones. Our structured sessions teach modern software and AI coordinates, preparing students for skilled placements."
    },
    {
      id: "women",
      title: "Women Empowerment & Livelihoods",
      icon: Users,
      bulletColor: "bg-purple-500",
      imageSeed: "women-group-belagavi",
      pills: ["Self-Help Groups (SHGs)", "Financial Autonomy", "Digital Literacy", "Social Leadership"],
      bullets: [
        "Formulating, registering, and strengthening rural Self-Help Groups (SHGs) under statutory cooperative society parameters.",
        "Establishing microcredit linkages with governmental and public bank lines to bypass predatory local money lenders.",
        "Administering hands-on loom crafts, tailoring, and eco-friendly product fabrication workshops to trigger village-led micro-businesses.",
        "Instructing joint leaders in digital ledger keeping, bank transacting, credit calculations, and corporate auditing metrics.",
        "Conducting social legal awareness and leadership training to promote active feminine voices in rural Gram Panchayat councils."
      ],
      impactFocus: "Triggering permanent financial independence, enhancing home budgeting capabilities, and scaling up micro-savings.",
      bgHex: "from-purple-50 to-fuchsia-50",
      textHex: "text-purple-800",
      description: "Cooperative self-help groups empower women to turn domestic skillsets into viable commercial trades. We act as facilitators, linking cooperative banks with local groups to fund embroidery and sustainable handicrafts."
    },
    {
      id: "health",
      title: "Health, Nutrition & Community Well-being",
      icon: Heart,
      bulletColor: "bg-rose-500",
      imageSeed: "medical-clinic-karnataka",
      pills: ["Preventive Health", "Nutrition Awareness", "Rural Camps", "Maternal Care"],
      bullets: [
        "Fulfilling recurring diagnostics outreach camps, providing free blood pressure, diabetes, and hemoglobin markers checks.",
        "Supplying high-grade maternal and pediatric vitamins, iron syrups, and natural protein nutritional aids directly.",
        "Hosting clear personal hygiene, water sanitation, and vector-borne sickness prevention clinics inside school blocks.",
        "Establishing village-level consulting channels with volunteer city doctors for remote telemedicine primary assessments.",
        "Organizing localized pediatric camps to diagnose and combat early-childhood developmental deficiencies early."
      ],
      impactFocus: "Lowering out-of-pocket rural clinical expenses, managing chronic conditions safely, and building healthy communities.",
      bgHex: "from-rose-50 to-red-50",
      textHex: "text-rose-800",
      description: "Health acts as the absolute baseline of progress. Our volunteer medical teams and diagnostics buses travel directly to unreached clusters to deliver vital medication, test facilities, and hygienic tutorials."
    },
    {
      id: "climate",
      title: "Environment & Climate Action",
      icon: Leaf,
      bulletColor: "bg-teal-500",
      imageSeed: "water-conservation-pond",
      pills: ["Water Conservation", "Soil Protection", "Pond Desilting", "Carbon Action"],
      bullets: [
        "Facilitating volunteer micro-irrigation installations (such as drip lines and sprinklers) to preserve critical underground aquifers.",
        "Executing physical desilting drives on traditional village ponds, reviving local water reservoirs for dry seasons.",
        "Educating on sustainable crop-residue disposal mechanisms, preventing hazardous open-air field burning practices.",
        "Organizing annual tree saplings plantation drives featuring robust native varieties around school compounds.",
        "Fostering organic mulching practices to secure vital soil moisture levels during hot regional summers."
      ],
      impactFocus: "Cultivating ecological buffers against intense seasonal droughts, safeguarding local soil, and protecting village micro-climates.",
      bgHex: "from-teal-50 to-cyan-50",
      textHex: "text-teal-800",
      description: "We help farmers build green resilience. By introducing smart watershed techniques, desilting lakes, and promoting climate-conscious agricultural methods, we insulate village coordinates from changing rain patterns."
    },
    {
      id: "livelihood",
      title: "Livelihoods & Rural Entrepreneurship",
      icon: Briefcase,
      bulletColor: "bg-amber-600",
      imageSeed: "financial-literacy-class",
      pills: ["Micro-Enterprises", "Vocational Training", "Market Access", "Digital Sales"],
      bullets: [
        "Educating youth on essential trades including solar panel installation, mechanical repair, and home electrical engineering.",
        "Connecting cottage weavers and rural food processing start-ups directly to city wholesale buyers and state fairs.",
        "Instructing smallholders on product photo-staging, digital catalog generation, and WhatsApp Business operations.",
        "Coordinating legal enterprise registration processes for regional woodcarvers, potters, and traditional fabric weavers.",
        "Providing step-by-step guidance on basic accounting, digital payment QR integration, and commercial dispatch procedures."
      ],
      impactFocus: "Fueling village economic ecosystems, minimizing school-leaver urban migration, and preserving local heritage.",
      bgHex: "from-amber-50 to-orange-50",
      textHex: "text-amber-800",
      description: "Rural entrepreneurship keeps village wealth local. Our programs provide essential trade certifications, digital cataloging support, and commercial supply channels to enable youth to build successful village businesses."
    }
  ];

  const activeArea = focusAreasList.find((area) => area.id === selectedAreaId) || focusAreasList[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans">
      {/* Visual Navigation Column list (Col span 5) */}
      <div className="lg:col-span-5 space-y-3.5">
        <span className="text-slate-400 block font-mono text-[11px] uppercase tracking-wider font-bold">
          Focus Dimensions
        </span>
        <div className="space-y-2.5">
          {focusAreasList.map((area) => {
            const IconComponent = area.icon;
            const isSelected = area.id === selectedAreaId;
            return (
              <button
                key={area.id}
                onClick={() => setSelectedAreaId(area.id)}
                className={`w-full text-left p-4 rounded-xl border transition flex items-center justify-between cursor-pointer group ${
                  isSelected
                    ? "bg-emerald-850 border-emerald-850 text-white shadow-md shadow-emerald-800/10"
                    : "bg-white border-slate-100 hover:border-emerald-200 text-slate-700 hover:bg-slate-50/55"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div
                    className={`p-2.5 rounded-lg border transition ${
                      isSelected
                        ? "bg-white/10 border-white/10 text-white"
                        : "bg-slate-50 border-slate-100 text-emerald-800 group-hover:bg-emerald-50"
                    }`}
                  >
                    <IconComponent className="w-5 h-5 flex-shrink-0" />
                  </div>
                  <div>
                    <span className="font-bold text-sm block leading-snug tracking-tight font-sans">
                      {area.title}
                    </span>
                    <span
                      className={`text-[10px] mt-0.5 block font-mono uppercase tracking-wider ${
                        isSelected ? "text-emerald-100" : "text-slate-400"
                      }`}
                    >
                      {area.pills[0]} • {area.pills[1]}
                    </span>
                  </div>
                </div>
                <ChevronRight
                  className={`w-4 h-4 flex-shrink-0 transition-transform ${
                    isSelected ? "translate-x-1 opacity-100 text-white" : "opacity-45 text-slate-400 group-hover:translate-x-1"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Detail Card panel (Col span 7) */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeArea.id}
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -15 }}
            transition={{ duration: 0.2 }}
            className={`bg-gradient-to-br ${activeArea.bgHex} rounded-2xl p-6 md:p-8 border border-emerald-100 shadow-sm flex flex-col justify-between h-full space-y-6`}
          >
            <div className="space-y-5">
              {/* Card top banner */}
              <div className="flex items-center space-x-4">
                <div className="bg-emerald-800 text-white p-3.5 rounded-2xl flex-shrink-0 shadow-lg shadow-emerald-800/10">
                  <activeArea.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 font-sans tracking-tight leading-tight">
                    {activeArea.title}
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-mono font-semibold">
                    Core Focus Area
                  </span>
                </div>
              </div>

              {/* Dynamic Contextual Photograph */}
              <div className="relative h-48 rounded-xl overflow-hidden border border-slate-200/40 shadow-sm ring-1 ring-slate-900/5">
                <img
                  src={`https://picsum.photos/seed/${activeArea.imageSeed}/800/450`}
                  alt={activeArea.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Explanatory intro */}
              <p className="text-slate-700 text-xs leading-relaxed font-sans border-l-4 border-emerald-800 pl-4 py-0.5">
                {activeArea.description}
              </p>

              {/* Bullet Objectives */}
              <div className="space-y-3 pt-1">
                <span className="text-[10px] font-bold font-mono text-slate-500 block uppercase tracking-widest">
                  Detailed Scope & Programs
                </span>
                <ul className="space-y-3 text-xs text-slate-600 font-sans leading-relaxed">
                  {activeArea.bullets.map((b, idx) => (
                    <li key={idx} className="flex items-start space-x-2.5">
                      <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${activeArea.bulletColor}`} />
                      <span className="leading-normal">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Impact Metric Banner */}
            <div className="bg-white/95 border border-slate-100 p-4 rounded-xl flex items-start space-x-3 shadow-sm">
              <div className="bg-emerald-50 text-emerald-800 p-2 rounded-lg flex-shrink-0 mt-0.5">
                <ArrowRight className="w-4 h-4" />
              </div>
              <div>
                <span className="text-[10px] font-bold font-mono uppercase text-emerald-800 tracking-wider">
                  Targeted Impact Focus
                </span>
                <p className="text-xs text-slate-700 font-bold font-sans mt-0.5 leading-snug">
                  {activeArea.impactFocus}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
