import React from "react";
import { ShieldCheck, Target, Heart, GraduationCap, ArrowUpRight } from "lucide-react";
import { SCHOOL_INFO } from "../data";

interface AboutUsProps {
  currentLang: "EN" | "BN";
}

export default function AboutUs({ currentLang }: AboutUsProps) {
  return (
    <section 
      id="about" 
      className="py-20 bg-bg-primary relative overflow-hidden border-b border-white/5"
    >
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-accent-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold text-highlight-gold tracking-widest">
            {currentLang === "EN" ? "OUR LEGACY & MISSION" : "আমাদের গৌরবময় ঐতিহ্য"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mt-3 tracking-tight">
            {currentLang === "EN" 
              ? "Over 4 Decades of Dedication to Modern Education" 
              : "আধুনিক শিক্ষার প্রসারে ৪ দশকেরও বেশি সক্রিয় অবদান"}
          </h2>
          <div className="h-[2px] w-12 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Core Layout: Grid of Collage & Speech */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-6">
          
          {/* LEFT: Premium Collage Image Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative group rounded-3xl overflow-hidden border-2 border-white/5 shadow-2xl bg-bg-card">
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-60 z-10"></div>
              <img 
                src={SCHOOL_INFO.schoolImageUrl} 
                alt="Chinguria N.I.H Secondary School Campus Collage" 
                referrerPolicy="no-referrer"
                className="w-full h-[320px] sm:h-[400px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const parent = e.currentTarget.parentElement;
                  if (parent) {
                    const fallback = document.createElement('div');
                    fallback.className = "w-full h-[320px] sm:h-[400px] bg-gradient-to-br from-bg-card to-bg-surface flex flex-col items-center justify-center p-6 text-center";
                    fallback.innerHTML = `
                      <div class="p-4 bg-white/5 rounded-full mb-3 border border-white/10 text-amber-400">🏫</div>
                      <h4 class="text-sm font-bold text-white">Chinguria N.I.H Campus</h4>
                      <p class="text-xs text-slate-400 mt-1 max-w-xs">Connecting generations with modern quality learning infrastructure in Bhandaria, Pirojpur.</p>
                    `;
                    parent.appendChild(fallback);
                  }
                }}
              />
              <div className="absolute bottom-5 left-5 right-5 z-20">
                <span className="px-2.5 py-1 bg-[#0F6B50] text-[#F8FAFC] text-[10px] font-bold rounded-md uppercase tracking-wider">
                  {currentLang === "EN" ? "Main Campus" : "বিদ্যালয় ক্যাম্পাস"}
                </span>
                <h4 className="text-sm font-bold text-white tracking-tight mt-2 sm:text-base leading-tight">
                  Chinguria Vitabaria, Bhandaria, Pirojpur
                </h4>
              </div>
            </div>

            {/* Sub Core Values Columns */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-bg-card border border-white/5 rounded-2xl">
                <Target className="w-5 h-5 text-highlight-gold mb-2.5" />
                <h4 className="text-xs font-bold text-text-primary">
                  {currentLang === "EN" ? "Our Mission" : "আমাদের লক্ষ্য"}
                </h4>
                <p className="text-[10px] text-text-secondary leading-relaxed mt-1">
                  {currentLang === "EN" ? SCHOOL_INFO.mission : "মানসম্মত ও তথ্যপ্রযুক্তিনির্ভর মাধ্যমিক শিক্ষার মাধ্যমে মেধা বিকাশ ও সুস্থ চরিত্র গঠন।"}
                </p>
              </div>
              <div className="p-4 bg-bg-card border border-white/5 rounded-2xl">
                <ShieldCheck className="w-5 h-5 text-violet-400 mb-2.5" />
                <h4 className="text-xs font-bold text-text-primary">
                  {currentLang === "EN" ? "Our Vision" : "আমাদের ভিশন"}
                </h4>
                <p className="text-[10px] text-text-secondary leading-relaxed mt-1">
                  {currentLang === "EN" ? SCHOOL_INFO.vision : "অভিজ্ঞ শিক্ষক ও প্রযুক্তির সমন্বয়ে আগামীর সুযোগ্য ও দক্ষ নেতৃত্ব গড়ে তোলা।"}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Principal's message & legacy points */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Principal Quote Section */}
            <div className="bg-bg-card border border-white/8 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
              <div className="absolute top-0 right-10 -translate-y-1/2 w-12 h-12 bg-white/5 rounded-full border border-white/10 flex items-center justify-center text-4xl text-highlight-gold font-serif leading-none italic pointer-events-none">
                “
              </div>
              <div className="flex items-center gap-4 border-b border-white/5 pb-5 mb-5">
                <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-accent-primary to-accent-secondary border border-white/20 flex items-center justify-center text-white font-black text-sm">
                  OF
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-text-primary">
                    {SCHOOL_INFO.principal}
                  </h3>
                  <p className="text-xs text-highlight-gold font-medium">
                    {currentLang === "EN" ? "Principal & Headmaster" : "প্রধান শিক্ষক"}
                  </p>
                  <p className="text-[10px] text-text-muted mt-0.5 font-medium">
                    Chinguria N.I.H Secondary School
                  </p>
                </div>
              </div>

              <p className="text-xs text-text-secondary leading-relaxed italic">
                {currentLang === "EN" ? (
                  `"${SCHOOL_INFO.principalMessage}"`
                ) : (
                  `"চিঙ্গুরিয়া নূরুল ইসলাম হাওলাদার মাধ্যমিক বিদ্যালয়ে আপনাদের স্বাগত জানাই। ১৯৭৯ সালে প্রতিষ্ঠার পর থেকে আমাদের মূল লক্ষ্য ছিল এমন আধুনিক সুশিক্ষা প্রদান করা যা শিক্ষার্থীদের আগামীর সমৃদ্ধ ভবিষ্যৎ বিনির্মাণে সাহায্য করবে। আমাদের মাল্টিমিডিয়া কম্পিউটার ল্যাব এবং সুনির্দিষ্ট একাডেমিক তদারকির মাধ্যমে আমরা একুশ শতকের দক্ষ মানবসম্পদ ও প্রযুক্তি-বান্ধব সমাজ গড়ে তুলছি। আমি স্কুলের অভিভাবক, প্রাক্তন শিক্ষক ও কৃতি শিক্ষার্থীদের শুভকামনা জানাই।"`
                )}
              </p>
            </div>

            {/* Core Values / Accomplishments Row */}
            <div className="space-y-3.5">
              <h3 className="text-xs uppercase font-bold text-text-secondary tracking-widest">
                {currentLang === "EN" ? "Why Parents Trust Our Academy" : "অভিভাবকদের আস্থার মূল কারণ সমূহ"}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5 p-3.5 bg-bg-card/50 border border-white/5 rounded-xl hover:bg-bg-card transition-colors">
                  <span className="p-1 px-1.5 text-xs font-bold rounded-lg bg-green-950/40 border border-green-500/30 text-green-400">✓</span>
                  <div>
                    <h4 className="text-xs font-semibold text-text-primary">
                      {currentLang === "EN" ? "Computer Lab Facilities" : "উন্নত কম্পিউটার ল্যাব সুবিধা"}
                    </h4>
                    <p className="text-[10px] text-text-muted leading-relaxed mt-0.5">
                      {currentLang === "EN" ? "15+ modern computers with dedicated instructors." : "হাতে-কলমে প্রযুক্তি শিক্ষাদানে নিজস্ব ল্যাব ও ইন্সট্রাক্টর।"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-bg-card/50 border border-white/5 rounded-xl hover:bg-bg-card transition-colors">
                  <span className="p-1 px-1.5 text-xs font-bold rounded-lg bg-green-950/40 border border-green-500/30 text-green-400">✓</span>
                  <div>
                    <h4 className="text-xs font-semibold text-text-primary">
                      {currentLang === "EN" ? "Qualified Subject Educators" : "অভিজ্ঞ বিষয়ভিত্তিক শিক্ষক"}
                    </h4>
                    <p className="text-[10px] text-text-muted leading-relaxed mt-0.5">
                      {currentLang === "EN" ? "11 expert instructors dedicated to individual care." : "১১ জন দক্ষ শিক্ষকবৃন্দ প্রতিটি শিক্ষার্থীর বিশেষ যত্ন নেন।"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-bg-card/50 border border-white/5 rounded-xl hover:bg-bg-card transition-colors">
                  <span className="p-1 px-1.5 text-xs font-bold rounded-lg bg-green-950/40 border border-green-500/30 text-green-400">✓</span>
                  <div>
                    <h4 className="text-xs font-semibold text-text-primary">
                      {currentLang === "EN" ? "Active Advisory Board" : "সক্রিয় পরিচালনা কমিটি"}
                    </h4>
                    <p className="text-[10px] text-text-muted leading-relaxed mt-0.5">
                      {currentLang === "EN" ? "Supervising educational upgrades and events." : "সুপরিচালিত ও গুণগত শিক্ষা নিশ্চিতকরণে সার্বক্ষণিক তদারকি।"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 p-3.5 bg-bg-card/50 border border-white/5 rounded-xl hover:bg-bg-card transition-colors">
                  <span className="p-1 px-1.5 text-xs font-bold rounded-lg bg-green-950/40 border border-green-500/30 text-green-400">✓</span>
                  <div>
                    <h4 className="text-xs font-semibold text-text-primary">
                      {currentLang === "EN" ? "Spacious Academic Ground" : "মনোরম প্রাকৃতিক পরিবেশ"}
                    </h4>
                    <p className="text-[10px] text-text-muted leading-relaxed mt-0.5">
                      {currentLang === "EN" ? "Comfortable, safe, and positive student development environment." : "ভিতাবারিয়া চিঙ্গুরিয়ার সবচেয়ে মনোরম এবং কোলাহলমুক্ত বিদ্যাপিঠ।"}
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
