import React, { useState, useEffect } from "react";
import { 
  GraduationCap, ShieldCheck, ArrowLeft, RefreshCw, Sparkles, Languages, 
  Home, Info, MessageSquare, AlertCircle, CheckCircle2, UserCheck, KeySquare, Database 
} from "lucide-react";
import { SCHOOL_INFO } from "../../data";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import OnboardingCards from "./OnboardingCards";
import SecurityPanel from "./SecurityPanel";
import Faq from "./Faq";
import Footer from "./Footer";

interface PortalPageProps {
  currentLang: "EN" | "BN";
  setLang: (lang: "EN" | "BN") => void;
  onExit: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export default function PortalPage({ currentLang, setLang, onExit, onNavigateSection }: PortalPageProps) {
  const [authState, setAuthState] = useState<"login" | "register">("login");
  const [onboardingStep, setOnboardingStep] = useState<number>(1);
  const [notification, setNotification] = useState<string | null>(null);
  
  // Successful simulation state
  const [loggedInProfile, setLoggedInProfile] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  // Monitor scrolling to dynamically shrink/style navbar
  useEffect(() => {
    const checkScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, []);

  const handleSuccessAuth = (fullName: string) => {
    setLoggedInProfile(fullName);
    setOnboardingStep(4); // Fully authenticated
    setNotification(
      currentLang === "EN" 
        ? `Successfully connected to database security pipelines. Setting up session workspace...`
        : `ডাটাবেজ কানেকশন সফল হয়েছে। আপনার ভার্চুয়াল অ্যাকাউন্ট লোড হচ্ছে...`
    );
  };

  const handleNavTransition = (secId: string) => {
    onNavigateSection(secId);
    onExit();
  };

  return (
    <div className="min-h-screen bg-[#0B1020] text-text-primary selection:bg-accent-primary/40 leading-relaxed font-sans relative flex flex-col justify-between overflow-x-hidden pt-20">
      
      {/* Dynamic Background visual ornaments (Floating blur elements as requested) */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-accent-primary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/4 right-5 w-72 h-72 bg-accent-secondary/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-highlight-gold/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* 1. Sticky Minimal Portal Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "bg-[#0B1020]/95 backdrop-blur-md py-3 shadow-xl border-b border-white/5" 
            : "bg-transparent py-4 border-b border-white/5"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Left brand logo */}
          <div 
            onClick={onExit}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img 
              src={SCHOOL_INFO.logoUrl} 
              alt="School Emblem" 
              className="w-8 h-8 sm:w-9 sm:h-9 object-contain bg-white/5 p-1 rounded-full border border-white/10 group-hover:border-accent-primary transition-all"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  const repl = document.createElement('div');
                  repl.className = "w-8 h-8 rounded-full bg-accent-primary/15 border border-accent-primary text-[#D4A017] flex items-center justify-center font-bold text-[9px]";
                  repl.textContent = "CNIH";
                  parent.appendChild(repl);
                }
              }}
            />
            <div className="flex flex-col">
              <span className="text-xs sm:text-sm font-bold text-white tracking-tight leading-none uppercase group-hover:text-highlight-gold transition-colors">
                {SCHOOL_INFO.shortName}
              </span>
              <span className="text-[8px] sm:text-[9px] text-[#94A3B8] font-semibold mt-0.5 tracking-wider uppercase">
                {currentLang === "EN" ? "SECURED INTRALINK" : "সুরক্ষিত অনলাইন পোর্টাল"}
              </span>
            </div>
          </div>

          {/* Right side navigation and languages */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            <button 
              onClick={onExit}
              className="hidden sm:flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-text-secondary hover:text-white cursor-pointer px-2 py-1 rounded"
            >
              <Home className="w-3.5 h-3.5 text-accent-primary" />
              <span>{currentLang === "EN" ? "Website" : "মূল পাতা"}</span>
            </button>

            <button 
              onClick={() => handleNavTransition("about")}
              className="hidden md:flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-text-secondary hover:text-white cursor-pointer px-2 py-1 rounded"
            >
              <Info className="w-3.5 h-3.5 text-accent-secondary" />
              <span>{currentLang === "EN" ? "About Us" : "পরিচিতি"}</span>
            </button>

            <button 
              onClick={() => handleNavTransition("contact")}
              className="hidden lg:flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-text-secondary hover:text-white cursor-pointer px-2 py-1 rounded"
            >
              <MessageSquare className="w-3.5 h-3.5 text-highlight-gold" />
              <span>{currentLang === "EN" ? "Contact" : "যোগাযোগ"}</span>
            </button>

            {/* Language Selection switch */}
            <button
              onClick={() => setLang(currentLang === "EN" ? "BN" : "EN")}
              className="px-2.5 py-1.5 text-text-secondary hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all text-[11px] font-bold flex items-center gap-1 cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5 text-highlight-gold" />
              <span>{currentLang === "EN" ? "বাং" : "EN"}</span>
            </button>

            {/* Exit/Back button */}
            <button
              onClick={onExit}
              className="px-3.5 py-1.5 bg-bg-surface hover:bg-bg-surface/80 text-white rounded-full text-[10px] sm:text-xs font-bold border border-white/10 flex items-center gap-1 cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
              <span>{currentLang === "EN" ? "Back to Main" : "পূর্ববর্তী পাতা"}</span>
            </button>

          </div>
        </div>
      </nav>

      {/* Core split content */}
      <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex-1 space-y-10 z-10">
        
        {/* Banner notification bar */}
        {notification && (
          <div className="p-3.5 bg-emerald-950/40 border border-emerald-500/20 text-emerald-300 text-xs rounded-2xl flex items-center gap-3 animate-fade-in">
            <span className="text-sm">🛡️</span>
            <p className="leading-snug">{notification}</p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT branding panel (Takes 5 cols) */}
          <section className="lg:col-span-5 space-y-6">
            
            {/* Aesthetic Card container holding branding content */}
            <div className="bg-[#151C36] border border-white/5 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-2xl">
              
              {/* Overlay abstract geometry background */}
              <div className="absolute inset-0 bg-[#7C3AED]/3 opacity-[0.02] pointer-events-none mb-10"></div>
              
              {/* Established badge badge */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0F6B50]/15 border border-[#0F6B50]/30 rounded-full mb-6 transform hover:scale-105 transition-transform">
                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] tracking-widest font-black uppercase text-emerald-400">
                  {currentLang === "EN" ? "Estd 1979 • Admin Approved" : "স্থাপিত ১৯৭৯ • অনুমোদিত পোর্টাল"}
                </span>
              </div>

              {/* Logotype structure */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 shadow-inner">
                  <GraduationCap className="w-7 h-7 text-highlight-gold" />
                </div>
                <div>
                  <h1 className="text-sm sm:text-base font-black text-white uppercase tracking-wider">
                    {SCHOOL_INFO.shortName}
                  </h1>
                  <p className="text-[10px] text-[#94A3B8] font-semibold">
                    {currentLang === "EN" ? "Official Academic Central Hub" : "মূল প্রশাসনিক তথ্যকেন্দ্র পোর্টাল"}
                  </p>
                </div>
              </div>

              {/* Main short invitation line */}
              <div className="space-y-3.5 border-t border-white/5 pt-4">
                <h2 className="text-base sm:text-lg font-black text-white leading-snug">
                  {currentLang === "EN" 
                    ? "Secure access to your verified school account" 
                    : "আপনার অনুমোদিত স্কুল অ্যাকাউন্টে সুরক্ষিত প্রবেশ করুন"}
                </h2>
                <p className="text-[11px] sm:text-xs text-[#CBD5E1] leading-relaxed font-medium">
                  {currentLang === "EN"
                    ? "Log in easily to configure grades notifications, manage notice boards, verify enrollment checklists and access remote teaching modules."
                    : "ইন-হাউস পরীক্ষার প্রগ্রেস রেকর্ড দেখা, নোটিশ নোটিফিকেশন সেটআপ করা বা শিক্ষক প্যানেলে অংশ নিতে একাউন্টে সাইন ইন করুন।"}
                </p>
              </div>

              {/* Core trust bullet list with design focus */}
              <div className="mt-8 space-y-4">
                
                {[
                  { titleEn: "Dynamic Student Portal Dashboard", titleBn: "ব্যক্তিগত স্টুডেন্ট ফলাফল ভিউয়ার", icon: "👨‍🎓" },
                  { titleEn: "Direct Teacher Curricular Hub", titleBn: "শিক্ষকমণ্ডলীর একাডেমিক কন্ট্রোল", icon: "👨‍🏫" },
                  { titleEn: "Real-Time Parent Tracking Notifications", titleBn: "অভিভাবকদের জন্য রিয়েল-টাইম তথ্য ট্র্যাকিং", icon: "👪" },
                  { titleEn: "Secure Multi-Factor System Protection", titleBn: "সম্পূর্ণ সুরক্ষিত ও পাসওয়ার্ড এনক্রিপ্টেড ডাটাবেজ", icon: "🛡️" }
                ].map((blt, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-bg-primary/45 rounded-2xl border border-white/5 hover:border-[#D4A017]/35 transition-all">
                    <span className="text-base select-none">{blt.icon}</span>
                    <span className="text-[11px] font-bold text-[#CBD5E1] tracking-wide self-center">
                      {currentLang === "EN" ? blt.titleEn : blt.titleBn}
                    </span>
                  </div>
                ))}

              </div>

            </div>

            {/* Visual statistics badge strip */}
            <div className="grid grid-cols-3 gap-3 bg-[#111833] border border-white/5 p-4 rounded-3xl text-center">
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white">300+</h4>
                <p className="text-[9px] text-[#94A3B8] uppercase">{currentLang === "EN" ? "Students" : "অধ্যয়নরত শিক্ষার্থী"}</p>
              </div>
              <div className="border-x border-white/5">
                <h4 className="text-xs sm:text-sm font-black text-white">11</h4>
                <p className="text-[9px] text-[#94A3B8] uppercase">{currentLang === "EN" ? "Teachers" : "যোগ্য শিক্ষক মণ্ডলী"}</p>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-black text-white">98.5%</h4>
                <p className="text-[9px] text-[#94A3B8] uppercase">{currentLang === "EN" ? "Success" : "উত্তীর্ণের রেকর্ড"}</p>
              </div>
            </div>

          </section>

          {/* RIGHT dynamic Auth card + Forms area (Takes 7 cols) */}
          <section className="lg:col-span-7 space-y-6">
            
            {/* MAIN AUTHENTICATION CARD */}
            <div className="bg-[#151C36] border border-[#D4A017]/15 rounded-3xl p-5 sm:p-7 relative overflow-hidden shadow-2xl card-glow">
              
              {/* SSL Encryption lock visual accent as requested */}
              <div className="absolute top-4 right-4 text-emerald-500 flex items-center gap-1 bg-[#0F6B50]/15 px-2.5 py-0.5 rounded-full border border-emerald-500/25">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="text-[8px] sm:text-[9px] font-semibold uppercase tracking-wider">SSL Encrypted</span>
              </div>

              {/* SUCCESS LOGGED IN STATE - Dashboard mock dashboard onboarding setup */}
              {loggedInProfile ? (
                <div className="space-y-6 py-6 text-center animate-fade-in">
                  
                  <div className="w-16 h-16 rounded-full bg-[#0F6B50]/20 flex items-center justify-center mx-auto border-2 border-emerald-500 shadow-lg shadow-emerald-900/30">
                    <CheckCircle2 className="w-9 h-9 text-emerald-400" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-white">
                      {currentLang === "EN" ? "Virtual Profile Successfully Set Up!" : "অনলাইন প্রোফাইল সফলভাবে সংযোজিত হয়েছে!"}
                    </h3>
                    <p className="text-xs text-[#CBD5E1] max-w-md mx-auto">
                      {currentLang === "EN" 
                        ? `Welcome aboard, ${loggedInProfile}. Your academic workspace is active under safe database constraints.`
                        : `স্বাগতম, ${loggedInProfile}। আপনার জন্য নির্ধারিত ডিজিটাল ক্লাসরুম সুরক্ষিত অবস্থায় চালু করা সম্পন্ন হয়েছে।`}
                    </p>
                  </div>

                  {/* Onboarding Preferences configurations as requested in part 6 with progress updates */}
                  <div className="bg-[#111833] rounded-2xl border border-white/5 p-4 text-left max-w-xl mx-auto space-y-4">
                    <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                      <Sparkles className="w-4 h-4 text-[#D4A017]" />
                      <span className="text-[10px] font-black uppercase tracking-wider text-white">
                        {currentLang === "EN" ? "ONBOARDING USER SETUP" : "ক্যাম্পাস পোর্টাল অনবোর্ডিং অপশনস্"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#CBD5E1]">
                      <label className="flex items-center gap-2 bg-bg-primary/50 p-2.5 rounded-xl border border-white/5 cursor-pointer hover:border-accent-primary/45 transition-colors">
                        <input type="checkbox" defaultChecked className="rounded accent-[#7C3AED]" />
                        <span>📣 {currentLang === "EN" ? "Result SMS Alerts" : "ফলাফল প্রকাশের SMS অ্যালার্ট"}</span>
                      </label>

                      <label className="flex items-center gap-2 bg-bg-primary/50 p-2.5 rounded-xl border border-white/5 cursor-pointer hover:border-accent-primary/45 transition-colors">
                        <input type="checkbox" defaultChecked className="rounded accent-[#7C3AED]" />
                        <span>📧 {currentLang === "EN" ? "Notice Notifications" : "জরুরী স্কুল নোটিশ ইমেইল"}</span>
                      </label>

                      <label className="flex items-center gap-2 bg-bg-primary/50 p-2.5 rounded-xl border border-white/5 cursor-pointer hover:border-accent-primary/45 transition-colors">
                        <input type="checkbox" defaultChecked className="rounded accent-[#7C3AED]" />
                        <span>📙 {currentLang === "EN" ? "Syllabus Downloads" : "নতুন কারিকুলাম ও সিলেবাস"}</span>
                      </label>

                      <label className="flex items-center gap-2 bg-bg-primary/50 p-2.5 rounded-xl border border-white/5 cursor-pointer hover:border-accent-primary/45 transition-colors">
                        <input type="checkbox" defaultChecked className="rounded accent-[#7C3AED]" />
                        <span>📸 {currentLang === "EN" ? "Newsletter Digest" : "স্কুল ম্যাগাজিন পরিপত্র"}</span>
                      </label>
                    </div>

                    <div className="p-2.5 bg-emerald-500/5 text-emerald-400 text-[10px] rounded-lg border border-emerald-500/20 leading-relaxed font-medium">
                      ✓ {currentLang === "EN" ? "Role validations are approved for mock demo. Setting up internal registers." : "রোল ভেরিফিকেশন সম্পন্ন হয়েছে। আপনি এখন স্কুল পোর্টালে যুক্ত আছেন।"}
                    </div>
                  </div>

                  {/* Actions buttons to continue/restart */}
                  <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
                    <button
                      onClick={onExit}
                      className="px-6 py-2.5 rounded-xl bg-highlight-gold text-bg-primary text-xs font-black uppercase tracking-wider cursor-pointer hover:opacity-90 transition-all font-sans"
                    >
                      {currentLang === "EN" ? "Go to Main Website" : "মূল ওয়েবসাইটে ফিরে যান"}
                    </button>
                    <button
                      onClick={() => {
                        setLoggedInProfile(null);
                        setOnboardingStep(1);
                        setNotification(null);
                      }}
                      className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold border border-white/10 cursor-pointer transition-all"
                    >
                      {currentLang === "EN" ? "Sign Out of demo" : "লগআউট ও পুনঃলগইন"}
                    </button>
                  </div>

                </div>
              ) : (
                <div className="space-y-6">
                  
                  {/* AUTH SWITCHER Header Tabs */}
                  <div className="flex bg-[#0B1020] rounded-xl p-1 border border-white/10 w-full max-w-sm">
                    <button
                      onClick={() => {
                        setAuthState("login");
                        setOnboardingStep(1);
                      }}
                      className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
                        authState === "login" 
                          ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-xl shadow-purple-900/15" 
                          : "text-text-muted hover:text-white"
                      }`}
                    >
                      {currentLang === "EN" ? "Account Login" : "পোর্টাল লগইন"}
                    </button>
                    <button
                      onClick={() => {
                        setAuthState("register");
                        setOnboardingStep(3); // Stepper role selection view
                      }}
                      className={`flex-1 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all cursor-pointer ${
                        authState === "register" 
                          ? "bg-gradient-to-r from-accent-primary to-accent-secondary text-white shadow-xl shadow-purple-900/15" 
                          : "text-text-muted hover:text-white"
                      }`}
                    >
                      {currentLang === "EN" ? "Create Account" : "পোর্টাল নিবন্ধন"}
                    </button>
                  </div>

                  {/* FORM RENDER WITH ANIMATED FEEL */}
                  <div className="animate-fade-in">
                    {authState === "login" ? (
                      <LoginForm 
                        currentLang={currentLang} 
                        onSuccess={handleSuccessAuth}
                        onSwitchRegister={() => {
                          setAuthState("register");
                          setOnboardingStep(3);
                        }}
                        onStepChange={(step) => setOnboardingStep(step)}
                      />
                    ) : (
                      <RegisterForm 
                        currentLang={currentLang}
                        onSuccess={handleSuccessAuth}
                        onSwitchLogin={() => {
                          setAuthState("login");
                          setOnboardingStep(1);
                        }}
                        onStepChange={(step) => setOnboardingStep(step)}
                      />
                    )}
                  </div>

                </div>
              )}

            </div>

            {/* Stepper tracker and onboarding offerings */}
            <OnboardingCards currentLang={currentLang} currentStep={onboardingStep} />

          </section>

        </div>

        {/* BOTTOM SECTION: Security features and Frequently Asked Questions */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <SecurityPanel currentLang={currentLang} />
          <Faq currentLang={currentLang} />
        </section>

        {/* Dedicated Auth Page footer */}
        <Footer currentLang={currentLang} />

      </main>

    </div>
  );
}
