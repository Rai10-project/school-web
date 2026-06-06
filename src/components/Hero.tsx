import React from "react";
import { 
  ArrowRight, ShieldCheck, Download, Award, Laptop, Users, Play, ExternalLink, Calendar 
} from "lucide-react";
import { SCHOOL_INFO, TEACHERS_DATA } from "../data";

interface HeroProps {
  currentLang: "EN" | "BN";
  onNavigate: (sectionId: string) => void;
}

export default function Hero({ currentLang, onNavigate }: HeroProps) {
  // Sizable subset of featured teachers to balance left and right
  const leftTeachers = TEACHERS_DATA.slice(0, 2); // Omar Faruk, Md. Rafiqul
  const rightTeachers = TEACHERS_DATA.slice(2, 4); // Sultana Razia, Abul Kalam

  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden bg-bg-primary geometric-overlay border-b border-white/5"
    >
      {/* Background radial glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-10 left-10 w-[250px] h-[250px] bg-accent-secondary/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* LEFT SYMMETRY: Senior Faculty Card Group (Desktop Only) */}
          <div className="hidden lg:grid lg:col-span-3 gap-6 animate-float-slow justify-end pr-2">
            <p className="text-[10px] text-highlight-gold font-bold tracking-widest text-right uppercase border-r-2 border-highlight-gold pr-3 mr-1">
              {currentLang === "EN" ? "Governing Faculty" : "প্রধান শিক্ষক মণ্ডলী"}
            </p>
            {leftTeachers.map((teacher, index) => (
              <div 
                key={teacher.id}
                className="w-64 bg-bg-card/90 border border-white/10 rounded-2xl p-4 shadow-xl card-glow backdrop-blur-md"
                style={{ animationDelay: `${index * 1.5}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full premium-gradient flex items-center justify-center text-white font-bold text-sm shadow-md border border-white/20">
                    {teacher.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-text-primary tracking-tight">{teacher.name}</h4>
                    <p className="text-[10px] text-highlight-gold font-medium mt-0.5">{teacher.role}</p>
                    <p className="text-[9px] text-text-muted mt-0.5 leading-none">{teacher.qualification}</p>
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/5 flex flex-wrap gap-1">
                  {teacher.subjects.map(s => (
                    <span key={s} className="text-[8px] bg-white/5 hover:bg-white/10 text-text-secondary px-2 py-0.5 rounded-full transition-colors border border-white/5 font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* MAIN CENTER: Centered Hero Copy & Interactive CTAs */}
          <div className="col-span-1 lg:col-span-6 text-center px-2 flex flex-col items-center">
            
            {/* Accreditation Badge */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-4 transform hover:scale-105 transition-transform">
              <Award className="w-3.5 h-3.5 text-highlight-gold" />
              <span className="text-[10px] sm:text-xs text-text-secondary font-medium tracking-wide">
                {currentLang === "EN" ? "Govt. Approved SEIP Institute • Estd. 1979" : "সরকারি অনুমোদিত বিদ্যাপীঠ • স্থাপিত ১৯৭৯ খ্রি."}
              </span>
            </div>

            {/* Campus Gateway & Signboard Header Image */}
            <div className="w-full max-w-sm sm:max-w-md aspect-[16/10] sm:aspect-[16/9.5] rounded-2xl overflow-hidden border border-[#D4A017]/25 relative shadow-2xl shadow-[#D4A017]/5 group mb-6 bg-bg-card flex flex-col justify-end">
              <img 
                src="/input_file_0.png" 
                alt="Chinguria N.I.H Secondary School physical campus gateway" 
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                onError={(e) => {
                  // Fallback to official collage URL if /input_file_0.png is not loaded
                  e.currentTarget.src = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbPQUyXtXxTdw6e-Euy42rEWIjAMNi5__aN01aZeQlvrRl30pNEgBDPDtk_LeCZbKwnycUydsqpJC5eqLDIFDaYgfB9d_BbB1PdPzrYzemL97KtojPWbrY_LbzYdYR1MjOGRS3K4c_eco1Xfueh-5096e4eo-zz7T5fQn2kMOsnyaCTAHWKJpTxU0880/s1600/collage.jpg";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/20 to-transparent"></div>
              
              {/* Badge Overlay */}
              <div className="absolute top-3 left-3 px-3 py-1 bg-[#0B1020]/80 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-1.5 shadow-lg">
                <span className="flex h-2 w-2 rounded-full bg-highlight-gold animate-pulse"></span>
                <span className="text-[9px] uppercase tracking-wider font-extrabold text-highlight-gold">
                  {currentLang === "EN" ? "Physical Campus View • 2026" : "বাস্তব ক্যাম্পাস গেট ও ভবন স্থিরচিত্র"}
                </span>
              </div>
              
              {/* Bottom Card Title Banner inside image */}
              <div className="relative z-10 p-3 bg-gradient-to-t from-bg-primary to-[#0B1020]/75 backdrop-blur-sm border-t border-white/5 text-left flex items-center justify-between">
                <div>
                  <h4 className="text-[11px] font-black tracking-wide text-white uppercase sm:text-xs">
                    {currentLang === "EN" ? "Official Main Gateway" : "বিদ্যালয়ের প্রধান ফটক"}
                  </h4>
                  <p className="text-[9px] text-[#94A3B8]">
                    {currentLang === "EN" ? "Bhandaria, Pirojpur, Bangladesh" : "ভাণ্ডারিয়া, পিরোজপুর"}
                  </p>
                </div>
                <div className="text-[10px] text-[#D4A017] font-semibold flex items-center gap-1">
                  <span className="px-1.5 py-0.5 bg-white/5 rounded border border-white/10 uppercase tracking-widest text-[8px]">
                    {currentLang === "EN" ? "Verified" : "অনুমোদিত"}
                  </span>
                </div>
              </div>
            </div>

            {/* Main Title heading with bilingual options */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-4xl xl:text-5xl font-black text-white leading-tight tracking-tight">
              {currentLang === "EN" ? (
                <>
                  Shape Your Future At <br />
                  <span className="bg-gradient-to-r from-violet-400 via-amber-300 to-indigo-400 bg-clip-text text-transparent">
                    Chinguria N.I.H
                  </span> <br />
                  Secondary School
                </>
              ) : (
                <>
                  সুযোগ্য ভবিষ্যৎ গড়ি <br />
                  <span className="bg-gradient-to-r from-violet-400 via-amber-300 to-indigo-400 bg-clip-text text-transparent">
                    চিঙ্গুরিয়া এন.আই.এইচ
                  </span> <br />
                  মাধ্যমিক বিদ্যালয়ে
                </>
              )}
            </h1>

            {/* School details / subtitle */}
            <p className="mt-5 text-xs sm:text-sm text-text-secondary max-w-xl leading-relaxed">
              {currentLang === "EN" ? (
                "A community of academic excellence in Bhandaria, Pirojpur. Providing comprehensive science, business, and arts curriculum alongside modern computer laboratory operations to foster intellectual leadership."
              ) : (
                "ভান্ডারিয়া, পিরোজপুরের এক ঐতিহ্যবাহী বিদ্যাপীঠ। আধুনিক কম্পিউটার ল্যাব এবং বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক শাখার সুসমন্বিত পাঠ্যক্রমের মাধ্যমে শিক্ষার্থীদের সৃজনশীল মেধা বিকাশে আমরা প্রতিশ্রুতিবদ্ধ।"
              )}
            </p>

            {/* Visual Indicators of Authority */}
            <div className="my-6 grid grid-cols-3 gap-2 py-3.5 border-y border-white/5 w-full max-w-md">
              <div className="flex flex-col items-center border-r border-white/5">
                <span className="text-sm font-bold text-highlight-gold">6 - 10</span>
                <span className="text-[9px] text-text-muted font-semibold uppercase tracking-wider mt-1">
                  {currentLang === "EN" ? "Classes" : "শ্রেণী সমূহ"}
                </span>
              </div>
              <div className="flex flex-col items-center border-r border-white/5">
                <span className="text-sm font-bold text-highlight-gold">Science / Commerce / Arts</span>
                <span className="text-[9px] text-text-muted font-semibold uppercase tracking-wider mt-1">
                  {currentLang === "EN" ? "Branches" : "শাখা বিভাগ"}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-sm font-bold text-success-green flex items-center gap-1">
                  <Laptop className="w-3.5 h-3.5 text-success-green inline" /> Lab
                </span>
                <span className="text-[9px] text-text-muted font-semibold uppercase tracking-wider mt-1">
                  {currentLang === "EN" ? "Facility" : "আইসিটি সুবিধা"}
                </span>
              </div>
            </div>

            {/* Core Action CTAs with high conversion triggers */}
            <div className="flex flex-col sm:flex-row items-center gap-3.5 w-full max-w-sm justify-center">
              <button
                onClick={() => onNavigate("admission")}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-highlight-gold hover:opacity-95 text-bg-primary text-xs font-black tracking-wider uppercase leading-none transition-all shadow-xl shadow-highlight-gold/15 transform hover:-translate-y-1 border border-highlight-gold/30 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{currentLang === "EN" ? "Apply for Admission" : "ভর্তি আবেদন করুন"}</span>
                <ArrowRight className="w-4 h-4 text-bg-primary stroke-[3]" />
              </button>
              
              <button
                onClick={() => onNavigate("results")}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-bg-surface border border-white/10 hover:border-accent-primary/50 text-white text-xs font-extrabold tracking-wider uppercase leading-none transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{currentLang === "EN" ? "View SSC Results" : "এসএসসি রেজাল্ট দেখুন"}</span>
              </button>
            </div>

            {/* Quick Notice Banner underneath hero actions */}
            <div 
              onClick={() => onNavigate("notices")}
              className="mt-6 flex items-center gap-2 px-3.5 py-1.5 bg-accent-primary/10 hover:bg-accent-primary/15 border border-accent-primary/20 rounded-lg cursor-pointer transition-colors max-w-sm group"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75 animate-duration-1000"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400"></span>
              </span>
              <p className="text-[10px] text-text-secondary font-medium truncate">
                <span className="text-highlight-gold font-bold">{currentLang === "EN" ? "NOTICE: " : "বিজ্ঞপ্তি: "}</span>
                {currentLang === "EN" ? "Admission Session 2026 Open Online" : "২০২৬ শিক্ষাবর্ষে ৬ষ্ঠ থেকে ৯ম শ্রেণীতে ভর্তি শুরু হয়েছে"}
              </p>
              <ExternalLink className="w-3 h-3 text-text-muted group-hover:text-text-primary transition-colors flex-shrink-0" />
            </div>

          </div>

          {/* RIGHT SYMMETRY: Senior Faculty Card Group (Desktop Only) */}
          <div className="hidden lg:grid lg:col-span-3 gap-6 animate-float-medium justify-start pl-2">
            <p className="text-[10px] text-highlight-gold font-bold tracking-widest text-left uppercase border-l-2 border-highlight-gold pl-3 ml-1">
              {currentLang === "EN" ? "Department Heads" : "বিভাগীয় শিক্ষক মণ্ডলী"}
            </p>
            {rightTeachers.map((teacher, index) => (
              <div 
                key={teacher.id}
                className="w-64 bg-bg-card/90 border border-white/10 rounded-2xl p-4 shadow-xl card-glow backdrop-blur-md"
                style={{ animationDelay: `${index * 1.8}s` }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent-secondary/30 border border-accent-secondary/50 flex items-center justify-center text-white font-bold text-sm shadow-md">
                    {teacher.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-text-primary tracking-tight">{teacher.name}</h4>
                    <p className="text-[10px] text-highlight-gold font-medium mt-0.5">{teacher.role}</p>
                    <p className="text-[9px] text-text-muted mt-0.5 leading-none">{teacher.qualification}</p>
                  </div>
                </div>
                <div className="mt-3 pt-2.5 border-t border-white/5 flex flex-wrap gap-1">
                  {teacher.subjects.map(s => (
                    <span key={s} className="text-[8px] bg-white/5 hover:bg-white/10 text-text-secondary px-2 py-0.5 rounded-full transition-colors border border-white/5 font-medium">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* MOBILE OR TABLET FACULTY CAROUSEL LIST (Tied in cleanly with the modular system) */}
        <div className="mt-12 lg:hidden space-y-4">
          <p className="text-center text-[10px] uppercase font-bold text-highlight-gold tracking-widest">
            {currentLang === "EN" ? "Our Leading Faculty members" : "আমাদের কৃতি শিক্ষক মণ্ডলী"}
          </p>
          <div className="flex gap-4 overflow-x-auto pb-4 px-1 scrollbar-premium snap-x">
            {TEACHERS_DATA.slice(0, 5).map((teacher) => (
              <div 
                key={teacher.id} 
                className="flex-shrink-0 w-60 bg-bg-card border border-white/10 rounded-2xl p-4 snap-center shadow-lg"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full premium-gradient flex items-center justify-center text-white font-black text-xs shadow-inner">
                    {teacher.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-text-primary">{teacher.name}</h4>
                    <p className="text-[10px] text-highlight-gold mt-0.5">{teacher.role}</p>
                    <p className="text-[9px] text-text-muted leading-tight mt-0.5">{teacher.qualification}</p>
                  </div>
                </div>
                <div className="mt-3.5 pt-2.5 border-t border-white/5 flex flex-wrap gap-1">
                  {teacher.subjects.map(s => (
                    <span key={s} className="text-[8px] bg-white/5 text-text-secondary px-1.5 py-0.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
