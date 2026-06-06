import React from "react";
import { 
  Facebook, Phone, Mail, MapPin, ArrowUp, Calendar, 
  Award, ShieldCheck, Heart, ExternalLink 
} from "lucide-react";
import { SCHOOL_INFO } from "../data";

interface FooterProps {
  currentLang: "EN" | "BN";
  onNavigate: (sectionId: string) => void;
}

export default function Footer({ currentLang, onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-bg-primary border-t border-white/8 relative overflow-hidden geometric-overlay pt-16 pb-8">
      {/* Absolute top border lighting glow */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-accent-primary/20 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-white/5 pb-12 mb-10">
          
          {/* Main Logo & description (Col: 5) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={SCHOOL_INFO.logoUrl} 
                alt="School Logo Outline" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 object-contain bg-white/5 p-1 rounded-full border border-white/10"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="flex flex-col">
                <span className="text-sm sm:text-base font-bold text-white tracking-tight">
                  {SCHOOL_INFO.shortName}
                </span>
                <span className="text-[10px] text-highlight-gold font-medium">
                  {currentLang === "EN" ? "Creating the Future • Est. 1979" : "সুনাগরিক গড়ার অঙ্গীকার • স্থাপিত ১৯৭৯"}
                </span>
              </div>
            </div>

            <p className="text-[11px] text-[#94A3B8] leading-relaxed max-w-sm">
              {currentLang === "EN"
                ? "Chinguria Nurul Islam Howlader Secondary School is a trusted beacon of modern academic development in Bhandaria, Pirojpur. We nurture scientific and value-based technology literacy."
                : "ভান্ডারিয়া, পিরোজপুরের এক বিশ্বস্ত ও ঐতিহ্যবাহী শিক্ষাপ্রতিষ্ঠান। ১৯৭৯ সাল থেকে আধুনিক যুগোপযোগী ও নৈতিক শিক্ষাদানের মাধ্যমে আমরা সমৃদ্ধ জাতি গঠনে কাজ করে যাচ্ছি।"}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a 
                href={SCHOOL_INFO.facebookUrl}
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-accent-primary text-text-secondary hover:text-white rounded-lg transition-all"
                title="Facebook Connect"
              >
                <Facebook className="w-4 h-4 text-blue-500" />
              </a>
              <a 
                href="mailto:cnihschool@gmail.com"
                className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 text-text-secondary hover:text-white rounded-lg transition-all"
                title="Email Inquiry"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a 
                href="tel:+8801715123456"
                className="p-2 bg-white/5 hover:bg-white/10 border border-white/5 text-text-secondary hover:text-white rounded-lg transition-all"
                title="Direct Phone Call"
              >
                <Phone className="w-4 h-4 text-emerald-500" />
              </a>
            </div>
          </div>

          {/* Quick Section Navigator Links (Col: 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[11px] uppercase tracking-wider text-highlight-gold font-black">
              {currentLang === "EN" ? "Institutional Portals" : "প্রয়োজনীয় সংযোগ"}
            </h4>
            <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
              <li>
                <button onClick={() => onNavigate("home")} className="hover:text-white transition-colors cursor-pointer text-left">
                  {currentLang === "EN" ? "Main Portal Home" : "মূল পাতা"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("about")} className="hover:text-white transition-colors cursor-pointer text-left">
                  {currentLang === "EN" ? "Legacy & Mission" : "আমাদের ঐতিহ্য ও বাণী"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("academic")} className="hover:text-white transition-colors cursor-pointer text-left">
                  {currentLang === "EN" ? "Curriculum Department" : "একাডেমিক বিভাগ সমূহ"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("notices")} className="hover:text-white transition-colors cursor-pointer text-left">
                  {currentLang === "EN" ? "Notices & Announcements" : "ভার্চুয়াল নোটিশ পোর্টাল"}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("admission")} className="hover:text-white transition-colors cursor-pointer text-left text-[#0F6B50] font-bold">
                  {currentLang === "EN" ? "Apply for Admission 2026" : "অনলাইন ভর্তি আবেদন ২০২৬"}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact help line Directory (Col: 4) */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-[11px] uppercase tracking-wider text-highlight-gold font-black">
              {currentLang === "EN" ? "Administrative Cabinet" : "প্রশাসনিক কার্যালয়"}
            </h4>
            
            <ul className="space-y-3.5 text-xs text-text-secondary">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {SCHOOL_INFO.location}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-500" />
                <span>+880 1715-123456</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-violet-400" />
                <span>info@chingurianih.edu.bd</span>
              </li>
            </ul>

            {/* Direct BackToTop Anchor button */}
            <div className="pt-2">
              <button
                onClick={handleScrollToTop}
                className="px-3.5 py-1.5 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-accent-primary text-white text-[10px] font-bold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer uppercase tracking-tight"
              >
                <ArrowUp className="w-3.5 h-3.5 text-highlight-gold" />
                <span>{currentLang === "EN" ? "Scroll to Top" : "উপরে চলে যান"}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Accreditation and Legal details panel */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-white/5 text-[10px] sm:text-xs text-text-muted">
          <div className="text-center md:text-left space-y-1">
            <p className="font-semibold text-[#F8FAFC]">
              &copy; {currentYear} {SCHOOL_INFO.fullName}. {currentLang === "EN" ? "All Rights Reserved." : "সর্বস্বত্ব সংরক্ষিত।"}
            </p>
            <p className="text-[9px] text-[#94A3B8]">
              {currentLang === "EN"
                ? "EIIN Code: XXXXXX • Board: Barisal Board • Non-Government Secondary School Enrolled."
                : "ইআইআইএন কোড: XXXXXX • শিক্ষা বোর্ড: বরিশাল বোর্ড • বেসরকারি নিম্ন মাধ্যমিক ও মাধ্যমিক অনুমোদিত বিদ্যালয়।"}
            </p>
          </div>

          <div className="flex items-center gap-4 text-[10px] font-semibold text-text-muted">
            <span className="flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-highlight-gold" />
              BISE Approved
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#0F6B50]" />
              Secured Portal
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
}
