import React, { useState } from "react";
import { Cpu, Atom, Landmark, Compass, Server, CheckCircle, ArrowRight, Laptop, Award } from "lucide-react";

interface AcademicProgramsProps {
  currentLang: "EN" | "BN";
  onNavigate: (sectionId: string) => void;
}

export default function AcademicPrograms({ currentLang, onNavigate }: AcademicProgramsProps) {
  const [activeBranch, setActiveBranch] = useState<"science" | "commerce" | "arts">("science");

  const classesList = [
    { num: "6", bn: "৬ষ্ঠ শ্রেণী", en: "Class 6", subjectsEn: "Bengali, English, General Maths, Science, Social studies, Religion, ICT", subjectsBn: "বাংলা, ইংরেজি, সাধারণ গণিত, বিজ্ঞান, সমাজ, ধর্মশিক্ষা, আইসিটি" },
    { num: "7", bn: "৭ম শ্রেণী", en: "Class 7", subjectsEn: "Bengali, English, General Maths, Science, History, Religion, ICT", subjectsBn: "বাংলা, ইংরেজি, সাধারণ গণিত, বিজ্ঞান, ইতিহাস, ধর্মশিক্ষা, আইসিটি" },
    { num: "8", bn: "৮ম শ্রেণী", en: "Class 8", subjectsEn: "Preparatory board modules, Bangla, English, Mathematics, ICT", subjectsBn: "বিশেষ জেএসসি প্রস্তুতি পাঠ্যক্রম, বাংলা, ইংরেজি, গণিত, আইসিটি" },
    { num: "9", bn: "৯ম শ্রেণী", en: "Class 9", subjectsEn: "Specialized branch division, Board textbook syllabus configurations", subjectsBn: "শাখা বিভাগ (বিজ্ঞান/ব্যবসায়/মানবিক), বোর্ড সুনির্দিষ্ট মূল বই সম্পন্নকরণ" },
    { num: "10", bn: "১০ম শ্রেণী", en: "Class 10", subjectsEn: "SSC Board Prep, Model test evaluations, Board test-paper archives", subjectsBn: "বিশেষ এসএসসি বোর্ড প্রস্তুতি, চূড়ান্ত মডেল টেস্ট, বিগত সালের টেস্ট পেপার সমাধান" }
  ];

  const branchDetails = {
    science: {
      icon: <Atom className="w-8 h-8 text-amber-400" />,
      titleEn: "Science Branch (Curriculum)",
      titleBn: "বিজ্ঞান বিভাগ (পাঠ্যক্রম)",
      descEn: "Designed for students passionate about medical sciences, engineering, and digital computations. Builds foundations for national university intake.",
      descBn: "উচ্চতর গণিত, পদার্থ, রসায়ন এবং জীববিজ্ঞানের সুসমন্বিত জ্ঞান। চিকিৎসা, প্রকৌশল ও আইটি শাখায় ক্যারিয়ার গড়ায় ইচ্ছুক শিক্ষার্থীদের জন্য উপযুক্ত।",
      subjectsEn: ["Physics", "Chemistry", "Higher Mathematics", "Biology"],
      subjectsBn: ["পদার্থবিজ্ঞান", "রসায়নবিজ্ঞান", "উচ্চতর গণিত", "জীববিজ্ঞান"],
      labScheduleEn: "Twice a week (Computer & General science apparatus)",
      labScheduleBn: "সপ্তাহে ২ দিন ল্যাব সেশন (ব্যবহারিকসহ)",
    },
    commerce: {
      icon: <Landmark className="w-8 h-8 text-indigo-400" />,
      titleEn: "Business & Commerce Branch",
      titleBn: "ব্যবসায় শিক্ষা বিভাগ",
      descEn: "Nurturing modern financial analytical powers, corporate accounts systems, and business legal objectives. Builds excellent administrative capacity.",
      descBn: "আধুনিক হিসাববিজ্ঞান, ব্যবসায় পরিচিতি ও ফিনান্স বিষয়ের ওপর বিশেষ দিকনির্দেশনা। ব্যাংকিং ও ব্যবসায়িক ক্যারিয়ার গঠনে অত্যন্ত সহায়ক।",
      subjectsEn: ["Accounting", "Finance & Banking", "Business Entrepreneurship", "General Maths"],
      subjectsBn: ["হিসাববিজ্ঞান", "ফিন্যান্স ও ব্যাংকিং", "ব্যবসায় উদ্যোগ", "সাধারণ গণিত"],
      labScheduleEn: "Once a week (Spreadsheets bookkeeping computations)",
      labScheduleBn: "সপ্তাহে ১ দিন ল্যাব সেশন (হিসাব নিকাশ)",
    },
    arts: {
      icon: <Compass className="w-8 h-8 text-sky-400" />,
      titleEn: "Arts & Humanities Branch",
      titleBn: "মানবিক বিভাগ",
      descEn: "Focused on global history, citizenship, geography core rules, and creative Bengali literature. Builds exceptional civil service prospects.",
      descBn: "ভূগোল, ইতিহাস ও পৌরনীতি বিষয়ের সহজ উপস্থাপনা। বাংলা ও বিশ্ব সাহিত্য বিষয়ে মেধা বিকাশ ও দেশপ্রেমের মূল্যবোধ বৃদ্ধি করা এর অন্যতম লক্ষ্য।",
      subjectsEn: ["Civics & Citizenship", "Geography & Environment", "History & Culture", "Islamic/Hindu Studies"],
      subjectsBn: ["পৌরনীতি ও নাগরিকতা", "ভূগোল ও পরিবেশ", "ইতিহাস ও ঐতিহ্য", "ধর্মশিক্ষা"],
      labScheduleEn: "Assisted visual visual media rooms",
      labScheduleBn: "মাল্টিমিডিয়া ক্লাস সেশন ব্যবহারিক",
    }
  };

  return (
    <section 
      id="academic" 
      className="py-20 bg-bg-primary relative overflow-hidden border-b border-white/5"
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold text-highlight-gold tracking-widest">
            {currentLang === "EN" ? "ACADEMIC HIERARCHY" : "একাডেমিক কার্যক্রম"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mt-3 tracking-tight">
            {currentLang === "EN" ? "Classes & Departmental Infrastructure" : "আমাদের পাঠ্যক্রম ও বিভাগীয় শাখা সমূহ"}
          </h2>
          <div className="h-[2px] w-12 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-xs text-text-secondary mt-3">
            {currentLang === "EN"
              ? "We administer general basic education curriculum under Barisal Secondary Education Board regulations, focusing on balanced STEM & humanities growth."
              : "আমরা বরিশাল মাধ্যমিক ও উচ্চ মাধ্যমিক শিক্ষা বোর্ডের অনুমোদিত পাঠ্যক্রম অনুযায়ী ৬ষ্ঠ থেকে ১০ম শ্রেণীর শিক্ষা কার্যক্রম এবং প্রযুক্তি পাঠ পরিচালনা করি।"}
          </p>
        </div>

        {/* Dynamic Class Grid Row */}
        <div className="space-y-4 mb-16">
          <h3 className="text-xs uppercase font-bold text-text-muted tracking-wide text-center">
            {currentLang === "EN" ? "Grade-wise Subject Outlines (Classes 6-10)" : "শ্রেণীভিত্তিক পাঠ্যক্রম পরিকল্পনা (৬ষ্ঠ - ১০ম)"}
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {classesList.map((cls) => (
              <div 
                key={cls.num}
                className="bg-bg-card border border-white/5 p-5 rounded-2xl hover:border-accent-primary/30 hover:bg-bg-card/75 transition-all text-center flex flex-col justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-full bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center text-accent-primary mx-auto mb-3 font-black text-xs group-hover:bg-accent-primary group-hover:text-white transition-all">
                    {cls.num}
                  </div>
                  <h4 className="text-sm font-bold text-text-primary">
                    {currentLang === "EN" ? cls.en : cls.bn}
                  </h4>
                  <p className="text-[10px] text-text-muted leading-relaxed mt-2.5">
                    {currentLang === "EN" ? cls.subjectsEn : cls.subjectsBn}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-white/5">
                  <span className="text-[9px] uppercase font-bold text-highlight-gold tracking-wide">
                    {currentLang === "EN" ? "Board Approved" : "বোর্ড অনুমোদিত"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Department Breakdown Tab Panel */}
        <div className="bg-bg-card/75 border border-white/8 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-white/5 pb-6 mb-8 gap-4">
            <div>
              <h3 className="text-md sm:text-lg font-bold text-text-primary tracking-tight">
                {currentLang === "EN" ? "Secondary Branches (Classes 9 & 10)" : "৯ম ও ১০ম শ্রেণীর বিভাগ ভিত্তিক শাখা"}
              </h3>
              <p className="text-[11px] text-text-muted mt-1 leading-normal">
                {currentLang === "EN" ? "Students matching talent scores select dynamic stream categories." : "৯ম শ্রেণীতে উত্তীর্ণ শিক্ষার্থীরা পরীক্ষার গ্রেড অনুযায়ী যেকোনো ১টি বিভাগ বেছে নিতে পারবে।"}
              </p>
            </div>

            {/* Tab Toggles */}
            <div className="flex bg-bg-primary rounded-xl p-1 border border-white/5 self-stretch md:self-auto">
              {(["science", "commerce", "arts"] as const).map((branch) => (
                <button
                  key={branch}
                  onClick={() => setActiveBranch(branch)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg transition-all capitalize whitespace-nowrap cursor-pointer ${
                    activeBranch === branch 
                      ? "bg-accent-primary text-white shadow-md shadow-accent-primary/25" 
                      : "text-text-secondary hover:text-white"
                  }`}
                >
                  {currentLang === "EN" ? branch : (branch === "science" ? "বিজ্ঞান" : branch === "commerce" ? "ব্যবসা " : "মানবিক")}
                </button>
              ))}
            </div>
          </div>

          {/* Active Tab Panel details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white/5 rounded-2xl border border-white/8 text-center flex-shrink-0">
                  {branchDetails[activeBranch].icon}
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-text-primary capitalize">
                    {currentLang === "EN" ? branchDetails[activeBranch].titleEn : branchDetails[activeBranch].titleBn}
                  </h4>
                  <span className="text-[10px] text-success-green font-bold">
                    {currentLang === "EN" ? "Syllabus Verified" : "সার্বক্ষণিক একাডেমিক মূল্যায়ন"}
                  </span>
                </div>
              </div>

              <p className="text-xs text-text-secondary leading-relaxed">
                {currentLang === "EN" ? branchDetails[activeBranch].descEn : branchDetails[activeBranch].descBn}
              </p>

              {/* Major subjects bullets */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                {(currentLang === "EN" ? branchDetails[activeBranch].subjectsEn : branchDetails[activeBranch].subjectsBn).map((sub, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-text-primary font-medium">
                    <span className="text-[#0F6B50]">✔</span>
                    <span>{sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ICT Computer Science focus highlight panels */}
            <div className="bg-bg-primary/90 rounded-2xl p-6 border border-white/5 space-y-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl"></div>
              
              <h4 className="text-xs font-bold text-highlight-gold uppercase tracking-wider flex items-center gap-1.5 border-b border-white/5 pb-2.5">
                <Laptop className="w-3.5 h-3.5 text-amber-500" />
                {currentLang === "EN" ? "Lab Schedule & Practice Hours" : "ল্যাব ও ব্যবহারিক ক্লাসের সূচী"}
              </h4>

              <div className="space-y-3">
                <div>
                  <p className="text-[9px] uppercase text-text-muted font-bold">{currentLang === "EN" ? "Practical lab hours" : "ল্যাব ব্যবহারের সুযোগ"}</p>
                  <p className="text-xs text-white font-semibold mt-0.5">
                    {currentLang === "EN" ? branchDetails[activeBranch].labScheduleEn : branchDetails[activeBranch].labScheduleBn}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] uppercase text-text-muted font-bold">{currentLang === "EN" ? "Computer science components" : "আইসিটি ও প্রযুক্তি ব্যবহার"}</p>
                  <p className="text-xs text-[#CBD5E1] mt-0.5">
                    {currentLang === "EN" 
                      ? "Basic office suites, typing lessons in Bengali/English layout, and primary algorithmic operations using modern workspace computers."
                      : "বেসিক ল্যাপটপ ড্রাইভিং, বাংলা/ইংরেজি টাইপিং মেথড ও ইন্টারনেটের ইতিবাচক ব্যবহারের ওপর হাতে-কলমে প্রশিক্ষণ।"}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] text-text-muted font-semibold">{currentLang === "EN" ? "Questions? Contact ICT Advisor" : "আইসিটি শিক্ষক: তারিকুল ইসলাম"}</span>
                <button
                  onClick={() => onNavigate("admission")}
                  className="text-xs text-highlight-gold hover:underline flex items-center gap-1 font-bold cursor-pointer"
                >
                  <span>{currentLang === "EN" ? "Inquire Admissions" : "অনলাইন ভর্তি আবেদন"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
