import React from "react";
import Logo from "./Logo";
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck } from "lucide-react";

interface FooterProps {
  setActiveTab: (tab: string) => void;
  activeTab: string;
}

export default function Footer({ setActiveTab, activeTab }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNav = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 font-sans text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand/Credentials block (Col Span 5) */}
          <div className="md:col-span-5 space-y-4">
            <Logo iconOnly={false} className="brightness-0 invert scale-100" />
            
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Raita Mitra Social Trust (R) is a micro-operational registered charitable non-profit trust based in Hubballi, Karnataka, dedicated to uplifting marginal farmers, strengthening women’s cooperative SHGs, and fostering tech training for rural youth.
            </p>

            <div className="flex flex-wrap gap-2 text-[10px] font-mono font-medium text-slate-500 pt-1">
              <span className="px-2.5 py-1 rounded bg-slate-950/50 border border-slate-800">
                Darpan: KA/2023/0342549
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-950/50 border border-slate-800">
                80G: Provisional Approval
              </span>
              <span className="px-2.5 py-1 rounded bg-slate-950/50 border border-slate-800">
                CSR Reg: CSR00059487
              </span>
            </div>
          </div>

          {/* Sitemaps (Col Span 3) */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-slate-400 font-bold font-mono text-xs uppercase tracking-widest block">
              Quick Portals
            </span>
            <ul className="space-y-2.5 text-xs">
              {[
                { id: "home", label: "NGO Introduction" },
                { id: "focus", label: "Focus Areas & Programs" },
                { id: "gallery", label: "Media & Field Gallery" },
                { id: "legal", label: "Legitimacy & Filings" },
                { id: "ai", label: "Ask Sahaaya AI Advisor" },
                { id: "donate", label: "80G Support Pledge" },
                { id: "contact", label: "Office Directions" },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNav(link.id)}
                    className={`hover:text-amber-300 transition text-left cursor-pointer p-0 bg-transparent border-0 ${
                      activeTab === link.id ? "text-amber-300 font-bold" : "text-slate-400"
                    }`}
                  >
                    • {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact coordinates (Col Span 4) */}
          <div className="md:col-span-4 space-y-4 text-xs font-sans text-slate-400">
            <span className="text-slate-400 font-bold font-mono text-xs uppercase tracking-widest block">
              Hubballi Central Secretariat
            </span>
            
            <div className="space-y-3">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span>
                  #37, First Floor, Pride Icon, Opposite Pride Circle, Gokul Road, Hubballi – 580030, Karnataka.
                </span>
              </div>

              <div className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href="tel:+917676376221" className="hover:text-white transition">
                  +91 76763 76221
                </a>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <a href="mailto:raitamitrasocialtrust@gmail.com" className="hover:text-white transition break-all">
                  raitamitrasocialtrust@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Lower row */}
        <div className="pt-8 flex flex-col md:flex-row md:items-center justify-between text-[11px] text-slate-500 font-sans gap-4">
          <p>© {currentYear} Raita Mitra Social Trust (R). All individual, civic, and intellectual rights reserved.</p>
          
          <div className="flex items-center space-x-4">
            <span className="flex items-center text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Govt Registered (Indian Trusts Act 1882)
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
