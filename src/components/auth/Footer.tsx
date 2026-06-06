import React from "react";
import { ShieldAlert, Award, Fingerprint } from "lucide-react";
import { SCHOOL_INFO } from "../../data";

interface FooterProps {
  currentLang: "EN" | "BN";
}

export default function Footer({ currentLang }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-white/5 pt-6 pb-4 text-center space-y-3.5 relative overflow-hidden">
      
      {/* Visual Badges indicating official status */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 text-[10px] sm:text-xs text-text-muted">
        <span className="flex items-center gap-1.5 font-semibold text-[#CBD5E1]">
          <Award className="w-3.5 h-3.5 text-highlight-gold" />
          BISE Barisal Accredited
        </span>
        <span className="h-3 w-[1px] bg-white/10"></span>
        <span className="flex items-center gap-1.5 font-semibold text-[#CBD5E1]">
          <Fingerprint className="w-3.5 h-3.5 text-[#7C3AED]" />
          SSL Enforced Portal
        </span>
        <span className="h-3 w-[1px] bg-white/10"></span>
        <span className="flex items-center gap-1.5 font-semibold text-[#CBD5E1]">
          <ShieldAlert className="w-3.5 h-3.5 text-emerald-500" />
          FOIP Compliant
        </span>
      </div>

      {/* Institutional and system disclaimer */}
      <div className="max-w-2xl mx-auto px-4">
        <p className="text-[10px] text-text-muted leading-relaxed">
          {currentLang === "EN" 
            ? "Chinguria Nurul Islam Howlader Secondary School is a non-governmental secondary academic institution located in Bhandaria, Pirojpur. Official registration can be confirmed via BISE portal records."
            : "চিংগুড়িয়া নুরুল ইসলাম হাওলাদার মাধ্যমিক বিদ্যাপীঠ, ভান্ডারিয়া, পিরোজপুরের একটি ঐতিহ্যবাহী সরকারি স্বীকৃতিপ্রাপ্ত বেসরকারি মাধ্যমিক বিদ্যালয়। সরকারি নোটিশ বোর্ড বরিশাল বোর্ডের তালিকাভুক্ত।"}
        </p>
      </div>

      <div className="text-[9px] text-text-muted font-mono">
        &copy; {currentYear} {SCHOOL_INFO.fullName}. {currentLang === "EN" ? "All Rights Secured." : "সর্বস্বত্ব সংরক্ষিত।"}
      </div>

    </footer>
  );
}
