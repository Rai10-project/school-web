import React, { useState } from "react";
import { 
  Bell, FileText, Calendar, ArrowUpRight, Search, Filter, 
  Download, ThumbsUp, Printer, AlertTriangle, CheckCircle 
} from "lucide-react";
import { NOTICES_DATA } from "../data";
import { Notice } from "../types";

interface NoticeBoardProps {
  currentLang: "EN" | "BN";
}

export default function NoticeBoard({ currentLang }: NoticeBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedNoticeId, setExpandedNoticeId] = useState<string | null>("N001");
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadProgress, setDownloadProgress] = useState<number>(0);

  const categories = [
    { id: "All", en: "All Notices", bn: "সকল নোটিশ" },
    { id: "Admission", en: "Admissions", bn: "ভর্তি বিজ্ঞপ্তি" },
    { id: "Exam", en: "Exams", bn: "পরীক্ষা সংক্রান্ত" },
    { id: "Academic", en: "Academic", bn: "একাডেমিক" },
    { id: "General", en: "General", bn: "সাধারণ" }
  ];

  const filteredNotices = NOTICES_DATA.filter((notice) => {
    const matchesCategory = selectedCategory === "All" || notice.category === selectedCategory;
    const matchesSearch = notice.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          notice.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownloadNotice = (notice: Notice) => {
    if (downloadingId) return;
    setDownloadingId(notice.id);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setDownloadingId(null);
            // Open window print dialogue for the expanded text as a PDF download backup
            const printContent = `
              ==========================================
              CHINGURIA NURUL ISLAM HOWLADER SECONDARY SCHOOL
              Logo: Established 1979 | Bhandaria, Pirojpur
              ==========================================
              OFFICIAL NOTICE CIRCULAR: ${notice.id}
              Date: ${notice.publishDate}
              Category: ${notice.category}
              Title: ${notice.title}
              
              Notice Content:
              ${notice.content}
              
              Signed,
              Principal Omar Faruk
              Chinguria N.I.H Secondary School
              ==========================================
            `;
            const blob = new Blob([printContent], { type: "text/plain" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `CNIH_Notice_${notice.id}.txt`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
          }, 600);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  const categoriesColors: Record<string, string> = {
    Admission: "bg-success-green/25 text-green-400 border-success-green/45",
    Exam: "bg-red-950/40 text-red-400 border-red-500/30",
    Academic: "bg-violet-950/40 text-violet-400 border-violet-500/30",
    General: "bg-sky-950/40 text-sky-400 border-sky-500/30",
  };

  return (
    <section 
      id="notices" 
      className="py-20 bg-bg-secondary relative overflow-hidden border-b border-white/5"
    >
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] bg-accent-primary/5 rounded-full blur-[90px] pointer-events-none animate-pulse-glow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between border-b border-white/10 pb-6 mb-10 gap-4">
          <div>
            <span className="text-xs uppercase font-bold text-highlight-gold tracking-widest flex items-center gap-1.5">
              <Bell className="w-3.5 h-3.5 text-amber-500 animate-bounce" />
              {currentLang === "EN" ? "Stay Updated" : "সর্বশেষ তথ্য কেন্দ্র"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight mt-2.5">
              {currentLang === "EN" ? "Virtual Notice Board" : "ভার্চুয়াল নোটিশ বোর্ড"}
            </h2>
            <p className="text-xs text-text-secondary mt-1 max-w-xl">
              {currentLang === "EN" 
                ? "Official announcements, calendar schedules, holiday closures, and exam procedures verified by the administrative cabinet."
                : "বিদ্যালয় প্রশাসন কর্তৃক ইস্যুকৃত সকল অফিসিয়াল আদেশ, ভর্তি বিজ্ঞপ্তি, ছুটির নোটিশ ও বোর্ড পরীক্ষার সময়সূচী।"}
            </p>
          </div>

          {/* Quick Stats Search Counter */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-text-muted" />
              <input 
                type="text"
                placeholder={currentLang === "EN" ? "Search announcements..." : "নোটিশ খুঁজুন..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-bg-card border border-white/10 hover:border-white/20 focus:border-accent-primary text-text-primary pl-9 pr-4 py-2 rounded-xl text-xs outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Categories Tab selector */}
        <div className="flex gap-1.5 overflow-x-auto pb-4 scrollbar-premium snap-x mb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border snap-center cursor-pointer ${
                selectedCategory === cat.id
                  ? "bg-accent-primary text-white border-accent-primary shadow-lg shadow-accent-primary/25"
                  : "bg-bg-card text-text-secondary hover:text-white hover:bg-bg-surface border-white/5"
              }`}
            >
              {currentLang === "EN" ? cat.en : cat.bn}
            </button>
          ))}
        </div>

        {/* Grid Notice Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Active Notice Feed List (Left) */}
          <div className="lg:col-span-7 space-y-4">
            {filteredNotices.length > 0 ? (
              filteredNotices.map((notice) => {
                const isPinned = notice.isPinned;
                const isExpanded = expandedNoticeId === notice.id;

                return (
                  <div
                    key={notice.id}
                    className={`bg-bg-card rounded-2xl p-5 border transition-all ${
                      isExpanded 
                        ? "border-accent-primary/60 shadow-lg shadow-accent-primary/5 ring-1 ring-accent-primary/30" 
                        : isPinned 
                        ? "border-amber-500/25 shadow-md shadow-amber-950/10" 
                        : "border-white/5 hover:border-white/10"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-2">
                        {isPinned && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-950/60 border border-amber-500/40 text-amber-400 text-[10px] font-bold flex items-center gap-1">
                            📌 {currentLang === "EN" ? "Pinned" : "জরুরী"}
                          </span>
                        )}
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${categoriesColors[notice.category] || "bg-white/5 text-text-secondary"}`}>
                          {notice.category}
                        </span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 text-text-muted text-[11px] font-medium">
                        <Calendar className="w-3.5 h-3.5 text-text-muted" />
                        <span>{notice.publishDate}</span>
                      </div>
                    </div>

                    <h3 
                      onClick={() => setExpandedNoticeId(notice.id)}
                      className="text-sm font-bold text-text-primary tracking-tight cursor-pointer hover:text-amber-400 transition-colors leading-snug"
                    >
                      {notice.title}
                    </h3>

                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-white/5 animate-fade-in">
                        <p className="text-xs text-text-secondary leading-relaxed whitespace-pre-line">
                          {notice.content}
                        </p>
                        
                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 bg-bg-primary/55 p-3 rounded-xl border border-white/5">
                          <span className="text-[10px] text-text-muted font-mono">
                            Ref: CNIH-{notice.id}
                          </span>
                          
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleDownloadNotice(notice)}
                              className="px-3.5 py-1.5 bg-accent-primary/20 hover:bg-accent-primary/30 text-accent-primary text-[10px] font-bold rounded-lg border border-accent-primary/30 transition-all flex items-center gap-1.5 cursor-pointer"
                            >
                              {downloadingId === notice.id ? (
                                <>
                                  <div className="w-2.5 h-2.5 border-2 border-accent-primary border-t-transparent rounded-full animate-spin"></div>
                                  <span>{downloadProgress}%</span>
                                </>
                              ) : (
                                <>
                                  <Download className="w-3 h-3" />
                                  <span>{currentLang === "EN" ? "Download File" : "বিজ্ঞপ্তি ডাউনলোড"}</span>
                                </>
                              )}
                            </button>
                            <button
                              onClick={() => window.print()}
                              className="p-1.5 bg-white/5 hover:bg-white/10 text-text-secondary hover:text-white rounded-lg border border-white/5"
                              title="Print Notice"
                            >
                              <Printer className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {!isExpanded && (
                      <button
                        onClick={() => setExpandedNoticeId(notice.id)}
                        className="mt-3 text-xs text-highlight-gold font-bold hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        <span>{currentLang === "EN" ? "Read Complete Notice" : "সম্পূর্ণ নোটিশ পড়তে ক্লিক করুন"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 bg-bg-card rounded-2xl border border-white/5">
                <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2 opacity-50" />
                <p className="text-xs font-semibold text-text-secondary">
                  {currentLang === "EN" ? "No matching notices found." : "কোন নোটিশ পাওয়া যায়নি।"}
                </p>
                <p className="text-[10px] text-text-muted mt-1">
                  {currentLang === "EN" ? "Try matching simpler category keywords." : "অনুগ্রহ করে কি-ওয়ার্ড পরিবর্তন করে দেখুন।"}
                </p>
              </div>
            )}
          </div>

          {/* Quick Notice board Sidebar Stats (Right) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Admission Open promo layout */}
            <div className="p-6 bg-gradient-to-br from-bg-card to-accent-primary/10 border border-accent-primary/20 rounded-3xl relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-32 h-32 bg-accent-primary/10 rounded-full blur-2xl pointer-events-none"></div>
              
              <h3 className="text-md font-bold text-text-primary tracking-tight mb-2 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 bg-[#0F6B50] rounded-full"></span>
                {currentLang === "EN" ? "Admissions Active" : "ভর্তি কার্যক্রম সক্রিয়"}
              </h3>
              
              <p className="text-xs text-text-secondary leading-relaxed mb-4">
                {currentLang === "EN" 
                  ? "Chinguria Nurul Islam Howlader Secondary School is enrolling new batch profiles for Classes 6 through 9. Complete digital registrations to book test configurations."
                  : "সুবিদিত চিঙ্গুরিয়া এন.আই.এইচ মাধ্যমিক বিদ্যালয়ে ৬ষ্ঠ থেকে ৯ম শ্রেণীতে ভর্তি আবেদন চলছে। আজই আপনার আবেদন সম্পন্ন করুন।"}
              </p>

              <div className="space-y-2.5 mb-5">
                <div className="flex items-center gap-2 text-xs font-medium text-text-primary">
                  <span className="text-[#0F6B50]">✔</span>
                  <span>{currentLang === "EN" ? "Class 6 to Class 9" : "৬ষ্ঠ হতে ৯ম শ্রেণী পর্যন্ত সুযোগ"}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-text-primary">
                  <span className="text-[#0F6B50]">✔</span>
                  <span>{currentLang === "EN" ? "Science, Arts & Commerce options" : "৩টি শাখাতেই ভর্তির সুযোগ"}</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-text-primary">
                  <span className="text-[#0F6B50]">✔</span>
                  <span>{currentLang === "EN" ? "Seat limitation applies (300+ capacity)" : "ল্যাব সুবিধাসহ সীমিত আসন"}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  const element = document.getElementById("admission");
                  element?.scrollIntoView({ behavior: "smooth" });
                }}
                className="w-full py-3 bg-highlight-gold hover:opacity-95 text-bg-primary rounded-xl text-xs font-black uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{currentLang === "EN" ? "Go to Enrollment Form" : "ভর্তি ফরমে চলে যান"}</span>
                <ArrowUpRight className="w-4 h-4 text-bg-primary stroke-[3]" />
              </button>
            </div>

            {/* Helpline details */}
            <div className="p-5 bg-bg-card border border-white/5 rounded-2xl">
              <h4 className="text-xs font-bold text-text-primary uppercase tracking-wider mb-3">
                {currentLang === "EN" ? "Admissions Hotline" : "ভর্তি সংযোগ হেল্পলাইন"}
              </h4>
              <p className="text-[11px] text-text-secondary leading-normal">
                {currentLang === "EN" 
                  ? "For physical form retrieval queries or offline registration hours, speak directly to the Headmaster cabinet helpline:"
                  : "অনলাইন ফরম পূরণ বা কোনো সমস্যার ক্ষেত্রে সরাসরি যোগাযোগ করুন:"}
              </p>
              <div className="mt-4 p-3 bg-bg-primary/60 border border-white/5 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <p className="text-[10px] text-text-muted">{currentLang === "EN" ? "Principal Omar Faruk" : "প্রধান শিক্ষক ওমর ফারুক"}</p>
                  <p className="text-text-primary font-bold mt-0.5">+880 1715-123456</p>
                </div>
                <a 
                  href="tel:+8801715123456"
                  className="px-3 py-1.5 bg-white/5 hover:bg-white/10 text-white font-bold rounded-lg text-[10px]"
                >
                  {currentLang === "EN" ? "Call" : "ফোন করুন"}
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
