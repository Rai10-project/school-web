import React, { useState } from "react";
import { HelpCircle, ChevronRight, GraduationCap, CheckCircle } from "lucide-react";

interface FaqProps {
  currentLang: "EN" | "BN";
}

export default function Faq({ currentLang }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const portalFaqs = [
    {
      qEn: "Who is allowed to register for an academic website account?",
      qBn: "কারা এই একাডেমিক পোর্টালে অ্যাকাউন্ট রেজিস্টার করতে পারবেন?",
      aEn: "Active students, their respective parents or legal guardians, certified teachers of the school, and general guests/visitors can register for an account.",
      aBn: "বিদ্যালয়ের অধ্যয়নরত শিক্ষার্থী, তাদের অভিভাবক, কর্মরত শিক্ষকমণ্ডলী এবং সাধারণ শুভানুধ্যায়ী বা পরিদর্শকরা এই পোর্টালে অ্যাকাউন্ট খুলতে পারবেন।"
    },
    {
      qEn: "How does the parent account verification work?",
      qBn: "অভিভাবকদের ভেরিফিকেশন কিভাবে সম্পন্ন হয়?",
      aEn: "Upon registering, entering the correct student ID and roll number links your account. The administrative council then verifies the link during routine school hour checkups.",
      aBn: "নিবন্ধনের সময়ে শিক্ষার্থীর নির্ধারিত রোল বা আইডি ইনপুট দিলে এটি সার্ভারের সাথে যুক্ত হবে। পরবর্তীতে স্কুল অফিস থেকে প্রয়োজনীয় ম্যাচিং নিশ্চিত করে অ্যাকাউন্ট সক্রিয় করে দেওয়া হয়।"
    },
    {
      qEn: "I forgot my portal password, how do I recover?",
      qBn: "আমি পোর্টালে ঢোকার পাসওয়ার্ড ভুলে গেলে কিভাবে পুনরুদ্ধার করব?",
      aEn: "Use the 'Forgot Password' helper option inside the login card. You can reset using either verified email addresses or the active mobile phone number linked during registration.",
      aBn: "লগইন প্যানেলে থাকা 'পাসওয়ার্ড পুনরুদ্ধার' লিঙ্কে যান। আপনার নিবন্ধিত ইমেইল বা ফোন নম্বরে তাৎক্ষণিক ওয়ান-টাইম পাসওয়ার্ড বা পিন পাঠিয়ে আইডি রিকোভার করা যাবে।"
    },
    {
      qEn: "Is registration mandatory for looking up public board results?",
      qBn: "বোর্ড পরীক্ষার ফলাফল দেখার জন্য কি নিবন্ধন করা বাধ্যতামূলক?",
      aEn: "No, board exam statistics and generic school notices are publicly available. Registered users get direct access to personal report cards, attendance status, and customized class timetables.",
      aBn: "না, এসএসসি ফলাফল এবং নোটিশ বোর্ড সবার জন্য উন্মুক্ত। তবে ব্যক্তিগত ইন-হাউস পরীক্ষার প্রগ্রেস রিপোর্ট, ক্লাস রুটিন ও শিক্ষার্থীর দৈনিক উপস্থিতি দেখতে নিবন্ধন প্রয়োজন।"
    }
  ];

  return (
    <div className="bg-bg-card border border-white/5 rounded-3xl p-6">
      <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-3">
        <HelpCircle className="w-5 h-5 text-highlight-gold" />
        <h3 className="text-xs font-black uppercase tracking-widest text-[#CBD5E1]">
          {currentLang === "EN" ? "PORTAL HELP & FREQUENT QUERIES" : "পোর্টাল এফএকিউ এবং সাধারণ জিজ্ঞাসা"}
        </h3>
      </div>

      <div className="space-y-3">
        {portalFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div 
              key={index}
              className={`border rounded-2xl transition-all ${
                isOpen 
                  ? "border-accent-primary/35 bg-[#1B2444]/40" 
                  : "border-white/5 hover:border-white/10 bg-bg-surface/50"
              }`}
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="w-full text-left p-4 flex justify-between items-center gap-3 cursor-pointer"
              >
                <span className="text-xs font-bold text-text-primary pr-2">
                  {currentLang === "EN" ? faq.qEn : faq.qBn}
                </span>
                <ChevronRight className={`w-4 h-4 text-text-muted transition-transform flex-shrink-0 ${isOpen ? "rotate-90 text-highlight-gold" : ""}`} />
              </button>

              {isOpen && (
                <div className="px-4 pb-4 text-[11px] text-[#94A3B8] leading-relaxed border-t border-white/5 pt-3 bg-bg-primary/20 rounded-b-2xl animate-fade-in">
                  {currentLang === "EN" ? faq.aEn : faq.aBn}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
