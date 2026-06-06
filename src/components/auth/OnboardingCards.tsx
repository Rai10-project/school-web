import React from "react";
import { GraduationCap, ShieldAlert, BadgeInfo, Bell, FileText, CheckCircle2 } from "lucide-react";

interface OnboardingCardsProps {
  currentLang: "EN" | "BN";
  currentStep: number; // 1 to 4
}

export default function OnboardingCards({ currentLang, currentStep }: OnboardingCardsProps) {
  // Stepper representation
  const stepperSteps = [
    { step: 1, titleEn: "Account Creation", titleBn: "অ্যাকাউন্ট তৈরি" },
    { step: 2, titleEn: "OTP Verification", titleBn: "মোবাইল ভেরিফিকেশন" },
    { step: 3, titleEn: "Admin Validation", titleBn: "রোস্টার অনুমতি" },
    { step: 4, titleEn: "Access Granted", titleBn: "অ্যাক্টিভ পোর্টাল" }
  ];

  const valueOfferings = [
    {
      icon: <GraduationCap className="w-5 h-5 text-highlight-gold" />,
      titleEn: "Student Academic Dashboard",
      titleBn: "শিক্ষার্থী ফলাফল ড্যাশবোর্ড",
      descEn: "Continuous tracking of grades, test results, attendance and customized syllabus files.",
      descBn: "ব্যক্তিগত রিপোর্ট কার্ড, স্কুল ক্লাসরুমের দৈনিক উপস্থিতি এবং সিলেবাস ট্র্যাকিংয়ের সুযোগ।"
    },
    {
      icon: <Bell className="w-5 h-5 text-[#7C3AED]" />,
      titleEn: "Immediate Circular Notifications",
      titleBn: "তাৎক্ষণিক নোটিশ নোটিফিকেশন",
      descEn: "Subscribe to mobile alerts or email digests about school calendars and exam schedules.",
      descBn: "আকস্মিক ছুটি, বার্ষিক ক্রীড়া প্রতিযোগিতা তথ্য অথবা পরীক্ষা সম্পর্কিত নোটিশ অ্যালার্ট রিসিভ করুন।"
    },
    {
      icon: <ShieldAlert className="w-5 h-5 text-emerald-500" />,
      titleEn: "Direct Guardian Liaison",
      titleBn: "অভিভাবক-শিক্ষক সার্বক্ষণিক যোগাযোগ",
      descEn: "Ensure transparent direct links with our Headmaster Omar Faruk and teachers for child success.",
      descBn: "প্রধান শিক্ষক ওমর ফারুক এবং ক্লাস টিচারদের সাথে সরাসরি অ্যাকাডেমিক অগ্রগতি রিভিউ সুবিধা।"
    }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Account Stepper Flow */}
      <div className="bg-bg-card border border-white/5 rounded-3xl p-5 relative overflow-hidden">
        <h4 className="text-[10px] uppercase font-black tracking-widest text-highlight-gold mb-4">
          {currentLang === "EN" ? "PORTAL ACTIVATION TRACKER" : "পোর্টাল অ্যাক্টিভেশন প্রগ্রেস"}
        </h4>

        {/* Stepper Grid layout */}
        <div className="grid grid-cols-4 gap-2 relative">
          {stepperSteps.map((s, idx) => {
            const isCompleted = s.step < currentStep;
            const isActive = s.step === currentStep;
            
            return (
              <div key={s.step} className="flex flex-col items-center text-center relative">
                {/* Visual Circle indicator */}
                <div 
                  className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs font-black transition-all border ${
                    isCompleted 
                      ? "bg-[#0F6B50]/20 text-emerald-400 border-[#0F6B50] shadow-md shadow-emerald-950/20" 
                      : isActive 
                        ? "bg-[#7C3AED] text-white border-[#7C3AED] shadow-lg shadow-purple-900/30 scale-105" 
                        : "bg-bg-primary text-text-muted border-white/10"
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : s.step}
                </div>

                {/* Step Subtitle details */}
                <span className="text-[9px] font-bold mt-2 text-white truncate max-w-full">
                  {currentLang === "EN" ? s.titleEn : s.titleBn}
                </span>

                {/* Progress bar connector */}
                {idx < 3 && (
                  <div className={`absolute top-3.5 sm:top-4 left-[calc(50%+16px)] right-[calc(-50%+16px)] h-[2px] -z-10 ${
                    s.step < currentStep ? "bg-emerald-500" : "bg-white/5"
                  }`}></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Custom Portal Benefits Block */}
      <div className="bg-bg-card border border-white/5 rounded-3xl p-5">
        <div className="flex items-center gap-2.5 mb-5 border-b border-white/5 pb-3">
          <BadgeInfo className="w-5 h-5 text-highlight-gold" />
          <h4 className="text-xs font-black uppercase tracking-widest text-[#CBD5E1]">
            {currentLang === "EN" ? "REGISTERED USER PRIVILEGES" : "নিবন্ধিত অ্যাকাউন্ট থাকার সুবিধাসমূহ"}
          </h4>
        </div>

        <div className="space-y-4">
          {valueOfferings.map((off, index) => (
            <div 
              key={index}
              className="flex items-start gap-3.5 p-3.5 bg-bg-surface/40 hover:bg-bg-surface/75 rounded-2xl border border-white/5 transition-all group"
            >
              <div className="p-2 bg-bg-primary rounded-xl border border-white/5 group-hover:scale-105 transition-transform">
                {off.icon}
              </div>
              <div className="space-y-1">
                <h5 className="text-[11px] font-bold text-white tracking-wide">
                  {currentLang === "EN" ? off.titleEn : off.titleBn}
                </h5>
                <p className="text-[10px] text-text-muted leading-relaxed">
                  {currentLang === "EN" ? off.descEn : off.descBn}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Verification Alert Info Footer */}
        <div className="mt-4 p-3 bg-highlight-gold/5 border border-highlight-gold/20 rounded-2xl flex items-center gap-2.5">
          <span className="text-lg">🛡️</span>
          <p className="text-[9px] text-[#D4A017] leading-normal font-medium">
            {currentLang === "EN" 
              ? "All registered academic profiles are mapped to school roster boards automatically."
              : "নিবন্ধিত সকল শিক্ষার্থীর তথ্য স্বয়ংক্রিয়ভাবে স্কুল রেজিস্ট্রেশন ফাইলের সাথে মিলিয়ে দেখা হবে।"}
          </p>
        </div>

      </div>

    </div>
  );
}
