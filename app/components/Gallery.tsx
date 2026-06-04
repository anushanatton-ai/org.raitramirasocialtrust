"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Images, 
  MapPin, 
  Calendar, 
  Tag, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Grid, 
  Sprout, 
  GraduationCap, 
  Users, 
  Heart, 
  Leaf,
  ZoomIn
} from "lucide-react";

interface GalleryPhoto {
  id: string;
  category: "all" | "agriculture" | "education" | "women" | "healthcare" | "environment";
  seed: string;
  title: string;
  description: string;
  location: string;
  date: string;
  team: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "photo-1",
    category: "agriculture",
    seed: "farming",
    title: "Organic Input Kit Distribution",
    description: "Handing over climate-resilient organic seeds, bio-fertilizers, and crop starter kits directly to smallholders in Dharwad district.",
    location: "Dharwad Block, Karnataka",
    date: "April 2026",
    team: "Agrarian Outreach Team"
  },
  {
    id: "photo-2",
    category: "agriculture",
    seed: "soil",
    title: "Practical Soil Health Assessment",
    description: "Agronomists demonstrating modern soil productivity evaluation and pH testing parameters to local farming clusters.",
    location: "Koppal Sub-District, Karnataka",
    date: "May 2026",
    team: "Soil Science Division"
  },
  {
    id: "photo-3",
    category: "education",
    seed: "classroom",
    title: "Rural Tech & Computer Lab",
    description: "Empowering school-aged rural children with computer literacy classes, basic internet navigation, and system commands.",
    location: "Hubballi Rural School, Karnataka",
    date: "March 2026",
    team: "Digital Sahaaya Team"
  },
  {
    id: "photo-4",
    category: "education",
    seed: "coding",
    title: "Youth AI & Coding Workshop",
    description: "Introducing high school students to visual blocks, basic logic, and generative AI functions at a community science center.",
    location: "Gokul Road Hub, Hubballi",
    date: "May 2026",
    team: "Edu-Tech Mentors"
  },
  {
    id: "photo-5",
    category: "women",
    seed: "women",
    title: "Cooperative SHG Inception Meets",
    description: "Women coming together to organize a bank-linked Self-Help Group (SHG), enabling community-owned micro-lending systems.",
    location: "Belagavi Block, Karnataka",
    date: "February 2026",
    team: "Women Empowerment Guild"
  },
  {
    id: "photo-6",
    category: "women",
    seed: "craft",
    title: "Indigenous Handloom Training Unit",
    description: "Cooperative cottage training enabling women self-sufficiency through traditional fabric weaving, tailoring, and quality audits.",
    location: "Haveri Municipal Center, Karnataka",
    date: "April 2026",
    team: "Livelihood Development Team"
  },
  {
    id: "photo-7",
    category: "healthcare",
    seed: "clinic",
    title: "Village Medical Screening Camps",
    description: "Arranging free checkups, sugar tests, blood pressure screenings, and diagnostic support for elders and remote villagers.",
    location: "Raichur Rural Divide, Karnataka",
    date: "January 2026",
    team: "Healthcare Volunteer Brigade"
  },
  {
    id: "photo-8",
    category: "healthcare",
    seed: "nutrition",
    title: "Maternal Health & Child Nutrition",
    description: "Counseling young mothers on nutritious diet guidelines and distributing essential vitamin supplements to combat rural malnutrition.",
    location: "Dharwad Outskirts, Karnataka",
    date: "May 2026",
    team: "Community Wellness Team"
  },
  {
    id: "photo-9",
    category: "environment",
    seed: "trees",
    title: "Community Sapling Plantation Drive",
    description: "Students and village youth working collaboratively to plant native shade-giving and fruit-bearing trees around school boundaries.",
    location: "Belagavi School Zone, Karnataka",
    date: "June 2026",
    team: "Green Shield Volunteers"
  },
  {
    id: "photo-10",
    category: "environment",
    seed: "water",
    title: "Rainwater Harvesting & Desilting",
    description: "Engaging local workforces to desilt ancient village ponds and establish high-efficiency aquifer recharge points.",
    location: "Haveri Sub-Location, Karnataka",
    date: "March 2026",
    team: "Watershed & Climate Group"
  },
  {
    id: "photo-11",
    category: "agriculture",
    seed: "harvest",
    title: "Farmers Cooperative Exchange Fair",
    description: "Facilitating grain and crop seeds swap meets, bringing together local farmers to trade climate-resilient millet seeds.",
    location: "Kundgol Zone, Karnataka",
    date: "May 2026",
    team: "Agrarian Outreach Team"
  },
  {
    id: "photo-12",
    category: "women",
    seed: "meeting",
    title: "Micro-Enterprise Financial Literacy",
    description: "Instructing cooperative leaders on digital ledger apps, cash books, statutory audits, and credit records reconciliation.",
    location: "Hubballi Secretariat, Karnataka",
    date: "May 2026",
    team: "Livelihood Development Team"
  }
];

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { id: "all", label: "All Photos", icon: Grid },
    { id: "agriculture", label: "Agriculture", icon: Sprout },
    { id: "education", label: "Tech Education", icon: GraduationCap },
    { id: "women", label: "Women SHGs", icon: Users },
    { id: "healthcare", label: "Health Outreach", icon: Heart },
    { id: "environment", label: "Eco & Climate", icon: Leaf }
  ];

  const filteredPhotos = selectedCategory === "all"
    ? GALLERY_PHOTOS
    : GALLERY_PHOTOS.filter(photo => photo.category === selectedCategory);

  const openLightbox = (photoId: string) => {
    const originalIndex = GALLERY_PHOTOS.findIndex(p => p.id === photoId);
    if (originalIndex !== -1) {
      setLightboxIndex(originalIndex);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const navigateLightbox = (direction: "prev" | "next") => {
    if (lightboxIndex === null) return;
    let nextIdx = direction === "next" ? lightboxIndex + 1 : lightboxIndex - 1;
    if (nextIdx < 0) nextIdx = GALLERY_PHOTOS.length - 1;
    if (nextIdx >= GALLERY_PHOTOS.length) nextIdx = 0;
    setLightboxIndex(nextIdx);
  };

  const activeLightboxPhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  return (
    <div className="space-y-8 font-sans">
      {/* Introduction block with standard elegant theme */}
      <div className="bg-emerald-50/50 rounded-2xl p-6 border border-emerald-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl space-y-2">
          <div className="flex items-center space-x-2 text-emerald-800 font-bold text-sm">
            <Images className="w-5 h-5 text-emerald-700" />
            <span className="uppercase tracking-wider font-mono">Grassroots Media Ledger</span>
          </div>
          <h4 className="text-xl font-bold text-slate-800 tracking-tight font-sans">
            Witness Our Direct Field Operations
          </h4>
          <p className="text-slate-600 text-xs leading-relaxed">
            Every digital catalog item marks a genuine action path completed by Raita Mitra Social Trust (R) across rural Karnataka coordinates. Browse through localized agricultural, technological, cooperative, and healthcare development metrics.
          </p>
        </div>

        <div className="flex-shrink-0 bg-white border border-emerald-100 p-4 rounded-xl text-center space-y-1 font-mono text-[10px] text-slate-500 max-w-xs">
          <span className="font-bold text-slate-700 block uppercase">Operational Integrity</span>
          <span className="text-emerald-700 font-semibold uppercase">100% Verified Work</span>
        </div>
      </div>

      {/* Categories Horizontal Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-100 pb-3">
        {categories.map((cat) => {
          const CatIcon = cat.icon;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center space-x-1.5 transition cursor-pointer ${
                isActive
                  ? "bg-emerald-850 text-white shadow-sm font-bold"
                  : "bg-white text-slate-600 hover:text-emerald-800 hover:bg-slate-50/80 border border-slate-100"
              }`}
            >
              <CatIcon className={`w-3.5 h-3.5 ${isActive ? "text-amber-300" : "text-slate-400"}`} />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Grid of Photo Cards */}
      <AnimatePresence mode="popLayout">
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredPhotos.map((photo) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              key={photo.id}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group flex flex-col justify-between"
            >
              {/* Image Container */}
              <div 
                onClick={() => openLightbox(photo.id)}
                className="relative h-56 bg-slate-100 cursor-pointer overflow-hidden leading-none block"
              >
                <img
                  src={`https://picsum.photos/seed/${photo.seed}/600/400`}
                  alt={photo.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-slate-900/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="bg-white/95 p-2 rounded-full shadow-lg text-slate-800">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
                {/* Category Badge */}
                <div className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-sm text-amber-300 text-[9px] font-bold font-mono uppercase tracking-widest px-2.5 py-1 rounded-lg">
                  {photo.category}
                </div>
              </div>

              {/* Text Card Details */}
              <div className="p-4.5 space-y-3 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h5 className="text-sm font-bold text-slate-800 tracking-tight font-sans leading-snug group-hover:text-emerald-800 transition-colors">
                    {photo.title}
                  </h5>
                  <p className="text-xs text-slate-500 leading-normal font-sans line-clamp-3">
                    {photo.description}
                  </p>
                </div>

                {/* Card Location/Date footer info */}
                <div className="pt-3.5 border-t border-slate-50 flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <div className="flex items-center space-x-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-700/60 flex-shrink-0" />
                    <span className="truncate max-w-[130px]">{photo.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
                    <span>{photo.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Lightbox Modal Overlay */}
      <AnimatePresence>
        {activeLightboxPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            {/* Direct Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white rounded-full p-2 border border-white/10 cursor-pointer transition z-50"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-full max-w-5xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-slate-800">
              
              {/* Left Column: Huge Image View */}
              <div className="relative flex-grow bg-black flex items-center justify-center min-h-[300px] lg:min-h-[480px] h-full">
                <img
                  src={`https://picsum.photos/seed/${activeLightboxPhoto.seed}/1000/700`}
                  alt={activeLightboxPhoto.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain max-h-[70vh]"
                />

                {/* Left navigation arrow */}
                <button
                  onClick={() => navigateLightbox("prev")}
                  className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 border border-slate-800 cursor-pointer transition"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                {/* Right navigation arrow */}
                <button
                  onClick={() => navigateLightbox("next")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black/80 text-white rounded-full p-2 border border-slate-800 cursor-pointer transition"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* Right Column: Detailed Context block */}
              <div className="lg:w-80 w-full p-6 text-white space-y-5 flex flex-col justify-between bg-slate-900 flex-shrink-0">
                <div className="space-y-4">
                  {/* Category Pill Tag */}
                  <div className="flex items-center space-x-1.5 text-amber-300 text-xs font-mono font-bold uppercase tracking-widest">
                    <Tag className="w-3.5 h-3.5" />
                    <span>{activeLightboxPhoto.category}</span>
                  </div>

                  <h4 className="text-lg font-bold font-sans tracking-tight text-white leading-snug">
                    {activeLightboxPhoto.title}
                  </h4>

                  <p className="text-slate-400 text-xs leading-relaxed font-sans">
                    {activeLightboxPhoto.description}
                  </p>
                </div>

                <div className="space-y-3 pt-5 border-t border-slate-850 text-xs font-sans">
                  {/* Location Coordinate list */}
                  <div className="flex items-start space-x-2.5">
                    <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div className="space-y-0.5">
                      <span className="text-slate-500 font-mono text-[10px] uppercase block tracking-wider">Field Location</span>
                      <span className="text-slate-200 font-medium font-sans">{activeLightboxPhoto.location}</span>
                    </div>
                  </div>

                  {/* Date marker */}
                  <div className="flex items-start space-x-2.5">
                    <Calendar className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div className="space-y-0.5">
                      <span className="text-slate-500 font-mono text-[10px] uppercase block tracking-wider">Timeline</span>
                      <span className="text-slate-200 font-medium font-sans">{activeLightboxPhoto.date}</span>
                    </div>
                  </div>

                  {/* Deploy team */}
                  <div className="flex items-start space-x-2.5">
                    <Users className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <div className="space-y-0.5">
                      <span className="text-slate-500 font-mono text-[10px] uppercase block tracking-wider">Deployment Team</span>
                      <span className="text-emerald-300 font-semibold font-sans">{activeLightboxPhoto.team}</span>
                    </div>
                  </div>
                </div>

                {/* Lightbox status bar */}
                <div className="text-[10px] font-mono text-slate-500 text-center pt-4 border-t border-slate-850">
                  Item {lightboxIndex !== null ? lightboxIndex + 1 : 0} of {GALLERY_PHOTOS.length}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
