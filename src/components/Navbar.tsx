import React, { useState, useEffect } from "react";
import { 
  Search, Languages, LogIn, Menu, X, ArrowRight, 
  School, GraduationCap, CheckCircle, Sparkles, User, Key, Eye, EyeOff
} from "lucide-react";
import { SCHOOL_INFO } from "../data";

interface NavbarProps {
  currentLang: "EN" | "BN";
  setLang: (lang: "EN" | "BN") => void;
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  onPortalClick?: () => void;
}

export default function Navbar({ currentLang, setLang, onNavigate, activeSection, onPortalClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginRole, setLoginRole] = useState<"student" | "teacher">("student");
  const [loginForm, setLoginForm] = useState({ id: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);
  const [loginError, setLoginError] = useState("");
  const [campusViewOpen, setCampusViewOpen] = useState(false);

  const navigationItems = [
    { id: "home", labelEn: "Home", labelBn: "মূল পাতা" },
    { id: "about", labelEn: "About", labelBn: "আমাদের সম্পর্কে" },
    { id: "academic", labelEn: "Academic", labelBn: "একাডেমিক" },
    { id: "admission", labelEn: "Admission", labelBn: "ভর্তি তথ্য" },
    { id: "results", labelEn: "Results", labelBn: "ফলাফল" },
    { id: "notices", labelEn: "Notice Board", labelBn: "নোটিশ বোর্ড" },
    { id: "gallery", labelEn: "Facilities", labelBn: "গ্যালারি ও সুবিধা" },
    { id: "contact", labelEn: "Contact", labelBn: "যোগাযোগ" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  const handleMockLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    
    if (!loginForm.id || !loginForm.password) {
      setLoginError(currentLang === "EN" ? "Please fill up all fields." : "দয়া করে সব ঘর পূরণ করুন।");
      return;
    }

    // Provide preloaded successful accounts
    if (loginRole === "student" && loginForm.id === "125432") {
      setLoggedInUser("Tahsan Howlader (Class 10)");
      setLoginOpen(false);
    } else if (loginRole === "teacher" && loginForm.id === "head1979") {
      setLoggedInUser("Omar Faruk (Headmaster)");
      setLoginOpen(false);
    } else {
      setLoginError(
        currentLang === "EN"
          ? "Invalid Credentials. Try Roll '125432' for student or ID 'head1979' for Headmaster."
          : "ভুল আইডি বা পাসওয়ার্ড। শিক্ষার্থীর জন্য '125432' অথবা প্রধান শিক্ষকের জন্য 'head1979' ব্যবহার করুন।"
      );
    }
  };

  return (
    <>
      <nav 
        id="navbar-root"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "glassmorphism py-2.5 shadow-lg border-b border-border-subtle" 
            : "bg-transparent py-4 border-b border-white/5"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo and Branding */}
            <div 
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => handleNavClick("home")}
            >
              <div className="relative">
                <img 
                  src={SCHOOL_INFO.logoUrl} 
                  alt="School Logo" 
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 sm:w-11 sm:h-11 object-contain bg-white/5 p-1 rounded-full border border-white/10 group-hover:border-accent-primary transition-colors"
                  onError={(e) => {
                    // Fallback if image fails
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const icon = document.createElement('div');
                      icon.className = "w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-accent-primary/20 border border-accent-primary flex items-center justify-center text-highlight-gold font-bold";
                      icon.textContent = "CNIH";
                      parent.appendChild(icon);
                    }
                  }}
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-sm sm:text-base font-semibold text-text-primary tracking-tight leading-tight group-hover:text-amber-400 transition-colors">
                    {SCHOOL_INFO.shortName}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCampusViewOpen(true);
                    }}
                    className="px-1.5 py-0.5 bg-amber-500/10 hover:bg-amber-500/20 border border-[#D4A017]/30 text-[#D4A017] text-[8px] font-black rounded flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>📸 {currentLang === "EN" ? "View Campus" : "ক্যাম্পাস ছবি"}</span>
                  </button>
                </div>
                <span className="text-[10px] sm:text-xs text-text-muted font-medium flex items-center gap-1.5 mt-0.5">
                  <span className="inline-block w-1.5 h-1.5 bg-success-green rounded-full"></span>
                  {currentLang === "EN" ? "Established 1979" : "স্থাপিত ১৯৭৯ খ্রি."}
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1.5">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium tracking-wide transition-all ${
                    activeSection === item.id
                      ? "text-highlight-gold bg-white/5 border-b-2 border-highlight-gold rounded-b-none"
                      : "text-text-secondary hover:text-text-primary hover:bg-white/5"
                  }`}
                >
                  {currentLang === "EN" ? item.labelEn : item.labelBn}
                </button>
              ))}
            </div>

            {/* Actions Panel */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Language Switcher */}
              <button
                onClick={() => setLang(currentLang === "EN" ? "BN" : "EN")}
                className="p-2 text-text-secondary hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                title={currentLang === "EN" ? "Switch to Bangla" : "ইংরেজিতে পরিবর্তন করুন"}
              >
                <Languages className="w-3.5 h-3.5 text-accent-primary" />
                <span>{currentLang === "EN" ? "বাং" : "EN"}</span>
              </button>

              {/* Notice Search Trigger */}
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-text-secondary hover:text-white bg-white/5 hover:bg-white/10 rounded-full border border-white/5 transition-all"
                title="Search notices & results"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Login Portal Trigger */}
              {loggedInUser ? (
                <div className="flex items-center gap-2 bg-accent-secondary/15 px-3 py-1.5 rounded-full border border-accent-secondary/25">
                  <div className="w-2 h-2 bg-success-green rounded-full animate-pulse"></div>
                  <span className="text-[11px] font-medium text-text-primary hidden md:inline truncate max-w-[120px]">
                    {loggedInUser}
                  </span>
                  <button 
                    onClick={() => setLoggedInUser(null)}
                    className="text-[10px] text-highlight-gold hover:underline cursor-pointer"
                  >
                    {currentLang === "EN" ? "Logout" : "লগআউট"}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    if (onPortalClick) {
                      onPortalClick();
                    } else {
                      setLoginOpen(true);
                    }
                  }}
                  className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 bg-white/5 hover:bg-white/10 text-white rounded-full text-xs font-semibold border border-white/10 transition-all cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  <span>{currentLang === "EN" ? "Portal Login" : "পোর্টাল লগইন"}</span>
                </button>
              )}

              {/* CTA Dynamic Button */}
              <button
                onClick={() => handleNavClick("admission")}
                className="px-4 py-1.5 sm:px-5 bg-gradient-to-r from-accent-primary to-accent-secondary hover:from-accent-secondary hover:to-accent-primary text-white text-xs font-bold rounded-full shadow-lg shadow-accent-primary/20 transition-all transform hover:-translate-y-0.5 cursor-pointer border border-white/10"
              >
                {currentLang === "EN" ? "Apply Online" : "অনলাইন ভর্তি"}
              </button>

              {/* Hamburger Button */}
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="p-2 text-text-secondary hover:text-white bg-white/5 rounded-md border border-white/5 lg:hidden transition-all cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary/90 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-lg bg-bg-card rounded-2xl border border-white/10 shadow-2xl p-6 overflow-hidden">
            <button 
              onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
              className="absolute top-4 right-4 p-1.5 text-text-muted hover:text-white bg-white/5 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-md font-bold mb-4 flex items-center gap-2">
              <Search className="w-4 h-4 text-highlight-gold" />
              {currentLang === "EN" ? "Quick Search Portal" : "কুইক সার্চ ড্রয়ার"}
            </h3>
            <div className="relative mb-6">
              <input 
                type="text"
                placeholder={currentLang === "EN" ? "Search notices, roll numbers, departments..." : "নোটিশ, রোল নম্বর বা একাডেমিক তথ্য সার্চ করুন..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-bg-primary border border-white/15 focus:border-accent-primary text-text-primary px-4 py-2.5 rounded-xl text-xs outline-none transition-colors"
              />
            </div>
            {/* Sample Links */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-wider text-text-muted font-bold">
                {currentLang === "EN" ? "Instant Queries" : "তাত্ক্ষণিক অনুসন্ধান"}
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => { handleNavClick("notices"); setSearchOpen(false); }}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-xs transition-colors border border-white/5"
                >
                  📣 {currentLang === "EN" ? "Admission Open Class 6" : "৬ষ্ঠ শ্রেণীতে ভর্তি বিজ্ঞপ্তি"}
                </button>
                <button 
                  onClick={() => { handleNavClick("results"); setSearchOpen(false); }}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-xs transition-colors border border-white/5"
                >
                  🎓 {currentLang === "EN" ? "SSC Result Check (125432)" : "এসএসসি রোল ১২৫৪৩২ চেক"}
                </button>
                <button 
                  onClick={() => { handleNavClick("gallery"); setSearchOpen(false); }}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-xs transition-colors border border-white/5"
                >
                  💻 {currentLang === "EN" ? "Computer Lab Facilities" : "কম্পিউটার ল্যাব সুবিধা"}
                </button>
                <button 
                  onClick={() => { handleNavClick("academic"); setSearchOpen(false); }}
                  className="p-2 bg-white/5 hover:bg-white/10 rounded-lg text-left text-xs transition-colors border border-white/5"
                >
                  ⚙️ {currentLang === "EN" ? "Science Dept Syllabus" : "বিজ্ঞান বিভাগের কার্যক্রম"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Portal Login Modal */}
      {loginOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary/90 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-bg-card rounded-2xl border border-white/10 shadow-2xl p-6 overflow-hidden">
            <button 
              onClick={() => { setLoginOpen(false); setLoginError(""); }}
              className="absolute top-4 right-4 p-1.5 text-text-muted hover:text-white bg-white/5 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center mb-6">
              <GraduationCap className="w-10 h-10 text-highlight-gold mx-auto mb-2" />
              <h3 className="text-lg font-bold text-text-primary">
                {currentLang === "EN" ? "Academic Portal Login" : "একাডেমিক পোর্টাল লগইন"}
              </h3>
              <p className="text-xs text-text-muted mt-1">
                {currentLang === "EN" ? "Access academic stats, attendance and reports." : "পরীক্ষার ফলাফল, উপস্থিতি ও রিপোর্ট কার্ড দেখুন।"}
              </p>
            </div>

            {/* Role Tab Selector */}
            <div className="flex bg-bg-primary rounded-lg p-1.5 mb-5 border border-white/5">
              <button
                type="button"
                onClick={() => setLoginRole("student")}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  loginRole === "student" ? "bg-accent-primary text-white" : "text-text-secondary hover:text-white"
                }`}
              >
                {currentLang === "EN" ? "Student Roll Search" : "শিক্ষার্থী রোল সার্চ"}
              </button>
              <button
                type="button"
                onClick={() => setLoginRole("teacher")}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  loginRole === "teacher" ? "bg-accent-primary text-white" : "text-text-secondary hover:text-white"
                }`}
              >
                {currentLang === "EN" ? "Teacher Portal" : "শিক্ষক প্যানেল"}
              </button>
            </div>

            <form onSubmit={handleMockLogin} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                  {loginRole === "student" 
                    ? (currentLang === "EN" ? "Student Exam Roll (e.g. 125432)" : "শিক্ষার্থীর রোল নম্বর (যেমন: 125432)")
                    : (currentLang === "EN" ? "Teacher ID (e.g. head1979)" : "শিক্ষক আইডি (যেমন: head1979)")
                  }
                </label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4 h-4 text-text-muted" />
                  <input 
                    type="text"
                    required
                    placeholder={loginRole === "student" ? "e.g., 125432" : "e.g., head1979"}
                    value={loginForm.id}
                    onChange={(e) => setLoginForm({ ...loginForm, id: e.target.value })}
                    className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary pl-10 pr-4 py-2.5 rounded-xl text-xs outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                  {currentLang === "EN" ? "Password (Any value below)" : "পাসওয়ার্ড (যেকোনো বসান)"}
                </label>
                <div className="relative">
                  <Key className="absolute left-3.5 top-3 w-4 h-4 text-text-muted" />
                  <input 
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary pl-10 pr-10 py-2.5 rounded-xl text-xs outline-none transition-colors"
                  />
                  <button 
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-text-muted hover:text-white"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <div className="p-3 bg-red-950/40 border border-red-500/30 text-red-300 rounded-xl text-xs">
                  {loginError}
                </div>
              )}

              <button 
                type="submit"
                className="w-full py-2.5 bg-gradient-to-r from-accent-primary to-accent-secondary text-white rounded-xl text-xs font-bold shadow-lg shadow-accent-primary/20 hover:opacity-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{currentLang === "EN" ? "Sign in Access" : "তথ্য সংযোগ করুন"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="p-2.5 bg-accent-primary/5 border border-accent-primary/20 rounded-xl text-[11px] text-text-secondary leading-normal">
                💡 <span className="font-semibold text-highlight-gold">Demo Tip:</span> Student: ID <code className="text-white font-mono">125432</code> & Password <code className="text-white font-mono">123</code>. Headmaster: ID <code className="text-white font-mono">head1979</code> & Password <code className="text-white font-mono">123</code>.
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[100] lg:hidden flex justify-end">
          {/* Backdrop */}
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          ></div>
          
          {/* Menu Panel */}
          <div className="relative w-full max-w-[280px] bg-bg-card h-full border-l border-white/10 p-6 flex flex-col justify-between z-10 shadow-2xl transition-all">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
                <div className="flex items-center gap-1.5">
                  <School className="w-5 h-5 text-highlight-gold" />
                  <span className="text-sm font-bold text-text-primary truncate max-w-[150px]">
                    {SCHOOL_INFO.shortName}
                  </span>
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 text-text-muted hover:text-white bg-white/5 rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Nav links */}
              <div className="space-y-2">
                {navigationItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                      activeSection === item.id 
                        ? "bg-accent-primary text-white" 
                        : "text-text-secondary hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{currentLang === "EN" ? item.labelEn : item.labelBn}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-40" />
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Panel */}
            <div className="pt-6 border-t border-white/10 space-y-3">
              <button
                onClick={() => { 
                  setMobileMenuOpen(false); 
                  if (onPortalClick) {
                    onPortalClick();
                  } else {
                    setLoginOpen(true);
                  }
                }}
                className="w-full py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <LogIn className="w-3.5 h-3.5 text-highlight-gold" />
                <span>{currentLang === "EN" ? "Portal Sign In" : "পোর্টাল সাইন ইন"}</span>
              </button>
              
              <div className="text-center">
                <p className="text-[10px] text-text-muted">
                  {SCHOOL_INFO.fullName}
                </p>
                <p className="text-[9px] text-highlight-gold mt-1">
                  Est. 1979 | Bhandaria, Pirojpur
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* CAMPUS GATEWAY REAL IMAGE VIEW LIGHTBOX MODAL */}
      {campusViewOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#0B1020]/95 p-4 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-4xl bg-[#111833] rounded-3xl border border-[#D4A017]/20 shadow-2xl p-5 overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header with Title and Close Trigger */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-6 bg-highlight-gold rounded-full"></div>
                <div>
                  <h3 className="text-sm sm:text-base font-bold text-white tracking-tight uppercase">
                    {currentLang === "EN" ? "Official Campus Gateway View" : "প্রধান তোরণ ও মূল বিদ্যাপীঠ ভবন"}
                  </h3>
                  <p className="text-[10px] text-[#94A3B8]">
                    {currentLang === "EN" ? "Chinguria Bazar, Bhandaria, Pirojpur, Bangladesh" : "চিংগুড়িয়া, ভান্ডারিয়া, পিরোজপুর"}
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setCampusViewOpen(false)}
                className="p-2 text-[#94A3B8] hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors z-20 cursor-pointer border border-white/5"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Picture wrapper with original details overlay */}
            <div className="flex-1 w-full bg-[#0B1020] rounded-2xl overflow-hidden flex items-center justify-center relative min-h-[250px] sm:min-h-[400px]">
              <img 
                src="/input_file_0.png" 
                alt="Chinguria N.I.H Secondary School Main Gate" 
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[55vh] object-contain rounded-xl shadow-lg border border-white/5"
                onError={(e) => {
                  e.currentTarget.src = "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgbPQUyXtXxTdw6e-Euy42rEWIjAMNi5__aN01aZeQlvrRl30pNEgBDPDtk_LeCZbKwnycUydsqpJC5eqLDIFDaYgfB9d_BbB1PdPzrYzemL97KtojPWbrY_LbzYdYR1MjOGRS3K4c_eco1Xfueh-5096e4eo-zz7T5fQn2kMOsnyaCTAHWKJpTxU0880/s1600/collage.jpg";
                }}
              />
              
              {/* Image Watermark / Overlay caption */}
              <div className="absolute bottom-4 right-4 px-2.5 py-1 bg-[#0B1020]/70 backdrop-blur-md rounded border border-[#D4A017]/20 text-[9px] text-[#D4A017] tracking-wider uppercase font-black">
                Est. 1979
              </div>
            </div>

            {/* Bottom details paragraph */}
            <div className="mt-4 pt-3 border-t border-white/5 text-xs text-text-secondary leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <p className="max-w-2xl text-[10px] sm:text-[11px] text-[#CBD5E1]">
                {currentLang === "EN" 
                  ? "This represents the official main entrance view and primary multi-story academic building of Chinguria Nurul Islam Howlader Secondary School, showing our traditional academic core."
                  : "এটি আমাদের চিংগুড়িয়া নুরুল ইসলাম হাওলাদার মাধ্যমিক বিদ্যাপীঠের মূল তোরণ গেট এবং ৩ তলা বিশিষ্ট মূল ভবন ও সুপ্রশস্ত আঙিনা যা ১৯৭৯ সাল থেকে জ্ঞান ছড়াতে নিবেদিত।"}
              </p>
              <button 
                onClick={() => setCampusViewOpen(false)}
                className="px-4 py-2 bg-highlight-gold text-bg-primary font-bold text-[11px] rounded-xl cursor-pointer hover:opacity-90 transition-all uppercase tracking-wider self-end sm:self-auto"
              >
                {currentLang === "EN" ? "Perfect" : "ঠিক আছে"}
              </button>
            </div>

          </div>
        </div>
      )}
    </>
  );
}
