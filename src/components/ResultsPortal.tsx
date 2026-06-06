import React, { useState } from "react";
import { 
  Award, SearchCheck, Printer, RefreshCw, AlertTriangle, BookOpen, 
  HelpCircle, ChevronRight, User, CheckCircle 
} from "lucide-react";
import { MOCK_RESULTS } from "../data";
import { ExamResult } from "../types";

interface ResultsPortalProps {
  currentLang: "EN" | "BN";
}

export default function ResultsPortal({ currentLang }: ResultsPortalProps) {
  const [examType, setExamType] = useState<"SSC" | "JSC">("SSC");
  const [rollNo, setRollNo] = useState("");
  const [regNo, setRegNo] = useState("");
  const [year, setYear] = useState("2026");
  
  const [searching, setSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<ExamResult | null>(null);
  const [searchAttempted, setSearchAttempted] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setSearchResult(null);
    setSearchAttempted(false);

    // Simulate database querying with preloaded data
    setTimeout(() => {
      const match = MOCK_RESULTS.find(
        (r) => 
          r.examType === examType && 
          r.rollNo === rollNo.trim() && 
          (regNo.trim() === "" || r.regNo === regNo.trim())
      );
      
      setSearchResult(match || null);
      setSearching(false);
      setSearchAttempted(true);
    }, 1200);
  };

  const handleClear = () => {
    setSearchResult(null);
    setSearchAttempted(false);
    setRollNo("");
    setRegNo("");
  };

  return (
    <section 
      id="results" 
      className="py-20 bg-bg-secondary relative overflow-hidden border-b border-white/5"
    >
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-accent-secondary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold text-highlight-gold tracking-widest flex items-center justify-center gap-1.5">
            <Award className="w-4 h-4 text-amber-500 animate-pulse" />
            {currentLang === "EN" ? "Institutional Competency" : "ফলাফল আর্কাইভ কেন্দ্র"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mt-3 tracking-tight">
            {currentLang === "EN" ? "JSC & SSC Board Examination Results" : "জেএসসি ও এসএসসি ফলাফল খোঁজ করুন"}
          </h2>
          <div className="h-[2px] w-12 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-xs text-text-secondary mt-3 max-w-xl mx-auto leading-relaxed">
            {currentLang === "EN" 
              ? "Official digital result sheet checker for registered candidates of Chinguria N.I.H Secondary School. Enter roll credentials below."
              : "চিঙ্গুরিয়া নূরুল ইসলাম হাওলাদার বিদ্যালয়ের অধীনে সম্পন্ন এসএসসি ও জেএসসি বোর্ড পরীক্ষার সম্মিলিত মার্কশীট ও গ্রেড মূল্যায়ন查询।"}
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-6">
          
          {/* LEFT: Search Query Panel */}
          <div className="lg:col-span-5 bg-bg-card border border-white/5 p-6 rounded-3xl shadow-xl">
            <h3 className="text-xs uppercase font-bold text-[#CBD5E1] tracking-widest mb-5 border-b border-white/5 pb-3">
              {currentLang === "EN" ? "Fill Academic Credentials" : "পরীক্ষার্থীর তথ্য সম্বলিত ঘর"}
            </h3>
            
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] uppercase font-bold text-text-muted mb-1.5">{currentLang === "EN" ? "Exam Type" : "পরীক্ষার ধরণ"}</label>
                  <select 
                    value={examType}
                    onChange={(e) => setExamType(e.target.value as "SSC" | "JSC")}
                    className="w-full bg-bg-primary border border-white/10 hover:border-white/20 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none transition-colors"
                  >
                    <option value="SSC">SSC (Secondary)</option>
                    <option value="JSC">JSC (Junior Secondary)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase font-bold text-text-muted mb-1.5">{currentLang === "EN" ? "Year" : "পরীক্ষার সাল"}</label>
                  <select 
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full bg-bg-primary border border-white/10 hover:border-white/20 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none transition-colors"
                  >
                    <option value="2026">2026</option>
                    <option value="2025">2025</option>
                    <option value="2024">2024</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-text-muted mb-1.5">
                  {currentLang === "EN" ? "Roll Number" : "রোল নম্বর"} <span className="text-amber-500">*</span>
                </label>
                <input 
                  type="text"
                  required
                  placeholder={currentLang === "EN" ? "e.g., 125432" : "যেমন: 125432"}
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3.5 py-2.5 rounded-xl text-xs outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold text-text-muted mb-1.5">
                  {currentLang === "EN" ? "Registration Number" : "রেজিস্ট্রেশন নম্বর (ঐচ্ছিক)"}
                </label>
                <input 
                  type="text"
                  placeholder={currentLang === "EN" ? "e.g., 1814987654" : "যেমন: 1814987654"}
                  value={regNo}
                  onChange={(e) => setRegNo(e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3.5 py-2.5 rounded-xl text-xs outline-none transition-colors"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                {searchAttempted && (
                  <button 
                    type="button"
                    onClick={handleClear}
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all text-center cursor-pointer"
                  >
                    {currentLang === "EN" ? "Clear" : "মুছে ফেলুন"}
                  </button>
                )}
                <button 
                  type="submit"
                  disabled={searching}
                  className="flex-3 py-2.5 bg-gradient-to-r from-accent-primary to-accent-secondary text-white rounded-xl text-xs font-bold shadow-lg shadow-accent-primary/20 hover:opacity-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {searching ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>{currentLang === "EN" ? "Checking Archives..." : "সার্ভার যাচাই করা হচ্ছে..."}</span>
                    </>
                  ) : (
                    <>
                      <SearchCheck className="w-4 h-4 text-highlight-gold" />
                      <span>{currentLang === "EN" ? "Verify Board Result" : "ফলাফল খুঁজুন"}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Tips for demo checks */}
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl text-[10px] text-text-muted leading-relaxed">
                💡 <span className="font-bold text-highlight-gold">{currentLang === "EN" ? "Search Tip:" : "ডেমো অনুসন্ধান:"}</span> {currentLang === "EN" ? "Enter SSC Roll" : "এসএসসি রোল"} <code className="text-white font-mono bg-white/5 px-1 py-0.5 rounded">125432</code> {currentLang === "EN" ? "or" : "অথবা"} JSC Roll <code className="text-white font-mono bg-white/5 px-1 py-0.5 rounded">802410</code> {currentLang === "EN" ? "to test the fully interactive report card." : "বসান লাইভ ট্রান্সক্রিপ্ট দেখতে।"}
              </div>

            </form>
          </div>

          {/* RIGHT: High-fidelity Grade transcript card view */}
          <div className="lg:col-span-7">
            {searching ? (
              <div className="bg-bg-card border border-white/5 rounded-3xl p-12 text-center flex flex-col items-center justify-center min-h-[300px]">
                <div className="w-10 h-10 border-4 border-accent-secondary border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-xs text-text-secondary font-semibold">
                  {currentLang === "EN" ? "Querying Board Registrar Database..." : "বোর্ড রেজিস্ট্রার ডেটা যাচাই করা হচ্ছে..."}
                </p>
                <p className="text-[10px] text-text-muted mt-1">
                  {currentLang === "EN" ? "Fetching provisional grade summaries for Chinguria N.I.H." : "অফিসিয়াল মার্কশিট ফাইল কানেক্ট করা হচ্ছে।"}
                </p>
              </div>
            ) : searchAttempted && searchResult ? (
              /* FOUND TRANSCRIPT VIEW */
              <div className="bg-bg-card border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-scale-up">
                
                {/* Transcript Header info */}
                <div className="flex flex-col sm:flex-row items-center justify-between border-b border-white/10 pb-5 mb-5 gap-4">
                  <div className="text-center sm:text-left">
                    <span className="px-2.5 py-0.5 bg-emerald-950/60 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full uppercase tracking-wider">
                      {searchResult.examType} Passed Result
                    </span>
                    <h3 className="text-md sm:text-lg font-bold text-text-primary mt-1.5 truncate max-w-[280px]">
                      {searchResult.studentName}
                    </h3>
                    <p className="text-[11px] text-[#94A3B8] font-medium leading-normal">
                      {currentLang === "EN" ? `Academic Stream: ${searchResult.department || "General"}` : `শাখা বিভাগ: ${searchResult.department === "Science" ? "বিজ্ঞান" : searchResult.department === "Commerce" ? "ব্যবসায় শিক্ষা" : "সাধারণ"}`}
                    </p>
                  </div>

                  {/* Score badge */}
                  <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/20 px-6 py-3.5 rounded-2xl border border-amber-500/30 text-center flex-shrink-0">
                    <span className="text-[9px] text-highlight-gold font-bold uppercase tracking-widest">{currentLang === "EN" ? "GPA SCORE" : "জিপিএ স্কোর"}</span>
                    <p className="text-2xl sm:text-3xl font-black text-amber-400 tracking-tight mt-1">{searchResult.gpa.toFixed(2)}</p>
                    <span className="text-xs font-bold text-white uppercase bg-amber-500 px-2 py-0.5 rounded-md mt-1.5 inline-block leading-none">{searchResult.grade}</span>
                  </div>
                </div>

                {/* Sub details: Roll, Reg */}
                <div className="grid grid-cols-3 gap-2 py-2.5 bg-bg-primary/50 rounded-xl px-4 text-xs font-medium text-text-secondary mb-5 border border-white/5">
                  <div>
                    <span className="text-[9px] text-text-muted block uppercase tracking-wider">{currentLang === "EN" ? "Exam Roll" : "রোল নম্বর"}</span>
                    <span className="font-bold text-white mt-0.5 inline-block">{searchResult.rollNo}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-text-muted block uppercase tracking-wider">{currentLang === "EN" ? "Reg No" : "রেজিস্ট্রেশন"}</span>
                    <span className="font-semibold text-white mt-0.5 inline-block">{searchResult.regNo}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-text-muted block uppercase tracking-wider">{currentLang === "EN" ? "Passing Year" : "পাসের বছর"}</span>
                    <span className="font-semibold text-white mt-0.5 inline-block">{searchResult.year}</span>
                  </div>
                </div>

                {/* Subject Grade Table */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-between text-[10px] uppercase font-black text-text-muted tracking-wider border-b border-white/5 pb-1 px-1">
                    <span>{currentLang === "EN" ? "Subject/Curriculum Module" : "বিষয় পাঠ্যক্রম"}</span>
                    <span>{currentLang === "EN" ? "Letter Grade" : "লেটার গ্রেড"}</span>
                  </div>
                  <div className="max-h-60 overflow-y-auto scrollbar-premium pr-1 space-y-1">
                    {searchResult.subjectsResult.map((sub, i) => (
                      <div 
                        key={i} 
                        className="flex items-center justify-between text-xs py-2 px-3.5 bg-white/[0.02] hover:bg-white/[0.04] border border-white/5 rounded-xl transition-colors"
                      >
                        <span className="font-semibold text-text-secondary">{sub.name}</span>
                        <span className="font-bold text-white bg-bg-surface px-2.5 py-0.5 rounded-lg border border-white/8 min-w-[32px] text-center">{sub.grade}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Result verification footer */}
                <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/5 justify-between items-center">
                  <span className="text-[10px] text-text-muted font-mono">
                    Official verification hash: CNIH-T-{searchResult.rollNo}-{searchResult.year}
                  </span>
                  <button 
                    onClick={() => window.print()}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold transition-all border border-white/5 flex items-center gap-1.5 cursor-pointer max-w-full"
                  >
                    <Printer className="w-3.5 h-3.5 text-amber-500" />
                    <span>{currentLang === "EN" ? "Print Score sheet" : "মার্কশিট প্রিন্ট"}</span>
                  </button>
                </div>

              </div>
            ) : searchAttempted && !searchResult ? (
              /* NOT FOUND EXCEED WARNING */
              <div className="bg-bg-card border border-red-500/20 rounded-3xl p-8 text-center min-h-[300px] flex flex-col items-center justify-center animate-scale-up">
                <AlertTriangle className="w-12 h-12 text-red-400 mb-4 opacity-75" />
                <h3 className="text-md font-bold text-text-primary">
                  {currentLang === "EN" ? "Student Record Not Found" : "পরীক্ষার্থীর তথ্য পাওয়া যায়নি"}
                </h3>
                <p className="text-xs text-text-secondary max-w-sm mt-2 leading-relaxed">
                  {currentLang === "EN" 
                    ? `We could not match Board records for Roll '${rollNo}' in Exam Year '${year}'. Verify roll input is valid.`
                    : `পরীক্ষার সাল '${year}' এর অধীনে ক্যান্ডিডেট রোল নম্বর '${rollNo}' এর সঠিক তথ্য মেলেনি। রোল নম্বরটি পুনযাচাই করুন।`}
                </p>

                <button 
                  onClick={handleClear}
                  className="mt-6 px-5 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  {currentLang === "EN" ? "Refresh Query Input" : "পুনরায় চেষ্টা করুন"}
                </button>
              </div>
            ) : (
              /* STATIC STANDBY INSTRUCTION */
              <div className="bg-bg-card border border-dashed border-white/10 rounded-3xl p-12 text-center min-h-[300px] flex flex-col items-center justify-center">
                <BookOpen className="w-12 h-12 text-text-muted mb-4 opacity-50" />
                <h4 className="text-sm font-bold text-text-secondary">
                  {currentLang === "EN" ? "Awaiting Archive Query Search" : "ফলাফল অনুসন্ধানের অপেক্ষায়"}
                </h4>
                <p className="text-xs text-text-muted mt-2 max-w-xs leading-normal">
                  {currentLang === "EN" 
                    ? "Fill the exam selection credentials on the left side and press 'Verify Board Result' to retrieve real academic grades."
                    : "বাম পাশে পরীক্ষার্থীর রোল নম্বর বসিয়ে 'ফলাফল খুঁজুন' বাটনে ক্লিক করলে লাইভ গ্রেড ও মার্কশীট প্রদর্শিত হবে।"}
                </p>
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
