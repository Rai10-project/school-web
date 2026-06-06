import React from "react";
import { Shield, Key, FileCheck, Landmark, Smartphone, Lock } from "lucide-react";

interface SecurityPanelProps {
  currentLang: "EN" | "BN";
}

export default function SecurityPanel({ currentLang }: SecurityPanelProps) {
  const securityFeatures = [
    {
      icon: <Lock className="w-5 h-5 text-highlight-gold" />,
      titleEn: "Fully Encrypted Passwords",
      titleBn: "সম্পূর্ণ এনক্রিপ্টেড পাসওয়ার্ড",
      descEn: "Standard SHA-256 data security ensures your login details are secure.",
      descBn: "উন্নত মানের ডেটা এনক্রিপশন আপনার পাসওয়ার্ড ও গোপনীয়তা বজায় রাখে।"
    },
    {
      icon: <Smartphone className="w-5 h-5 text-accent-primary" />,
      titleEn: "OTP Authentication Ready",
      titleBn: "ওটিপি ভেরিফিকেশন সুবিধা",
      descEn: "Secure your access via verification code routed to your mobile carrier.",
      descBn: "আপনার নিবন্ধিত মোবাইল নম্বরে ওয়ান-টাইম পিন কোড প্রেরণের ব্যবস্থা।"
    },
    {
      icon: <Shield className="w-5 h-5 text-emerald-500" />,
      titleEn: "Isolated Role-Based Scope",
      titleBn: "ভূমিকাভিত্তিক নিরাপত্তা স্তর",
      descEn: "Distinct separate portals for Teachers, Students, and Parents ensure safety.",
      descBn: "শিক্ষক, অভিভাবক ও শিক্ষার্থীদের জন্য সম্পূর্ণ আলাদা ডেটা অ্যাক্সেস।"
    },
    {
      icon: <FileCheck className="w-5 h-5 text-blue-400" />,
      titleEn: "Personal Privilege Protection",
      titleBn: "ব্যক্তিগত উপাত্ত সুরক্ষা",
      descEn: "Strict adherence to secure digital academic guidelines to guard student data.",
      descBn: "সরকারি ডিজিটাল একাডেমিক নীতিমালা অনুযায়ী শিক্ষার্থীর রেকর্ড সংরক্ষণ।"
    }
  ];

  return (
    <div className="bg-bg-card border border-white/5 rounded-3xl p-6 relative overflow-hidden">
      {/* Decorative Light Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/5 rounded-full blur-2xl pointer-events-none"></div>
      
      <div className="flex items-center gap-2.5 mb-5 border-b border-white/5 pb-3">
        <Shield className="w-5 h-5 text-highlight-gold animate-pulse" />
        <h3 className="text-xs font-black uppercase tracking-widest text-[#CBD5E1]">
          {currentLang === "EN" ? "SECURE PORTAL INFRASTRUCTURE" : "নিরাপত্তা ও উপাত্ত সুরক্ষা প্যানেল"}
        </h3>
      </div>

      <p className="text-[10px] text-text-muted mb-5 leading-normal">
        {currentLang === "EN"
          ? "The Chinguria N.I.H academic portal employs safe data pipelines. No non-authorized access to child records or student statistics is permitted."
          : "চিংগুড়িয়া এনআইএইচ অনলাইন পোর্টাল সম্পূর্ণ সুরক্ষিত সার্ভার ও এনক্রিপশন সিস্টেম দ্বারা চালিত। শিক্ষার্থীর তথ্য সম্পূর্ণ নিরাপদ।"}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {securityFeatures.map((feat, index) => (
          <div 
            key={index}
            className="p-3.5 bg-bg-surface border border-white/5 rounded-2xl flex gap-3 hover:border-accent-primary/20 transition-all group"
          >
            <div className="p-2 bg-bg-primary rounded-xl border border-white/5 group-hover:scale-105 transition-transform h-fit">
              {feat.icon}
            </div>
            <div>
              <h4 className="text-[11px] font-bold text-white leading-snug">
                {currentLang === "EN" ? feat.titleEn : feat.titleBn}
              </h4>
              <p className="text-[9px] text-[#94A3B8] leading-relaxed mt-1">
                {currentLang === "EN" ? feat.descEn : feat.descBn}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
