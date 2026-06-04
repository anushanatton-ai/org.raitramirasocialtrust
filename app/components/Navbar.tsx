"use client";

import React, { useState } from "react";
import Logo from "./Logo";
import { Menu, X, Heart, ShieldCheck, HelpCircle, Phone, Sprout, Home, Images } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "focus", label: "Focus Areas", icon: Sprout },
    { id: "gallery", label: "Gallery & Photos", icon: Images },
    { id: "legal", label: "Legal & Compliance", icon: ShieldCheck },
    { id: "ai", label: "AI Sahaaya Advisor", icon: HelpCircle },
    { id: "contact", label: "Contact Us", icon: Phone },
  ];

  const handleMobileNav = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          {/* Brand Logo - click to go Home */}
          <button
            onClick={() => handleMobileNav("home")}
            className="flex items-center space-x-2 text-left bg-transparent border-0 cursor-pointer p-0"
          >
            <Logo />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold font-sans tracking-tight transition flex items-center space-x-1.5 cursor-pointer ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-600 hover:text-emerald-800 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-emerald-700" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Call to Action */}
          <div className="hidden lg:flex items-center">
            <button
              onClick={() => setActiveTab("donate")}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs tracking-tight shadow transition flex items-center space-x-1.5 cursor-pointer ${
                activeTab === "donate"
                  ? "bg-emerald-950 text-amber-300 pointer-events-none"
                  : "bg-emerald-850 hover:bg-emerald-900 text-white hover:shadow-md"
              }`}
            >
              <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span>Donate (80G Tax Exclusion)</span>
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-slate-500 hover:text-slate-700 hover:bg-slate-50 p-2 rounded-xl border border-slate-100 cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-slate-200 bg-white/95 px-4 pt-2 pb-6 space-y-2 animate-fade-in font-sans">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleMobileNav(item.id)}
                className={`w-full text-left p-3 rounded-lg text-sm font-semibold flex items-center space-x-3 transition cursor-pointer ${
                  isActive
                    ? "bg-emerald-50 text-emerald-800"
                    : "text-slate-600 hover:bg-slate-50 hover:text-emerald-800"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "text-emerald-700" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 border-t border-slate-100">
            <button
              onClick={() => handleMobileNav("donate")}
              className="w-full py-3 bg-emerald-850 hover:bg-emerald-900 text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow cursor-pointer"
            >
              <Heart className="w-4 h-4 text-rose-300 fill-rose-300" />
              <span>Donate (80G Tax Savings)</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
