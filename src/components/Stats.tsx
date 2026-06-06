import React from "react";
import { Users, GraduationCap, Calendar, Trophy, Laptop } from "lucide-react";
import { SCHOOL_INFO } from "../data";

interface StatsProps {
  currentLang: "EN" | "BN";
}

export default function Stats({ currentLang }: StatsProps) {
  const yearsOfLegacy = new Date().getFullYear() - SCHOOL_INFO.established;

  const statItems = [
    {
      id: "years",
      value: `${yearsOfLegacy}+`,
      labelEn: "Years of Educational Legacy",
      labelBn: "শিক্ষাদানের গৌরবময় বছর",
      descriptionEn: "Providing values since 1979",
      descriptionBn: "১৯৭৯ সাল থেকে সাফল্যের গৌরব",
      icon: <Calendar className="w-5 h-5 text-highlight-gold" />,
    },
    {
      id: "students",
      value: SCHOOL_INFO.stats.students,
      labelEn: "Enrolled Active Students",
      labelBn: "সক্রিয় ছাত্র-ছাত্রী সংখ্যা",
      descriptionEn: "Classes 6 to 10 operations",
      descriptionBn: "৬ষ্ঠ থেকে ১০ম শ্রেণী পর্যন্ত",
      icon: <Users className="w-5 h-5 text-sky-400" />,
    },
    {
      id: "teachers",
      value: `${SCHOOL_INFO.stats.teachers}`,
      labelEn: "Certified Academicians",
      labelBn: "দক্ষ ও অভিজ্ঞ শিক্ষক মণ্ডলী",
      descriptionEn: "Expert subject representatives",
      descriptionBn: "বিষয়ভিত্তিক অভিজ্ঞ শিক্ষক",
      icon: <GraduationCap className="w-5 h-5 text-violet-400" />,
    },
    {
      id: "success",
      value: SCHOOL_INFO.stats.successRate,
      labelEn: "SSC / JSC Board Pass Rate",
      labelBn: "বোর্ড পরীক্ষার সাফল্য হার",
      descriptionEn: "Consistent premier performance",
      descriptionBn: "উচ্চ জিপিএ এবং এ+ অর্জন",
      icon: <Trophy className="w-5 h-5 text-highlight-gold" />,
    }
  ];

  return (
    <section className="bg-bg-secondary py-12 relative overflow-hidden border-b border-white/5">
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statItems.map((stat) => (
            <div 
              key={stat.id}
              className="bg-bg-card/40 border border-white/5 hover:border-white/10 p-6 rounded-2xl shadow-lg transition-all hover:bg-bg-card flex items-start gap-4 hover:-translate-y-0.5 group"
            >
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center flex-shrink-0 group-hover:border-accent-primary/50 transition-colors">
                {stat.icon}
              </div>
              <div>
                <dt className="text-2xl sm:text-3xl font-black text-text-primary tracking-tight leading-none">
                  {stat.value}
                </dt>
                <dd className="text-xs font-bold text-text-secondary mt-1.5 leading-snug">
                  {currentLang === "EN" ? stat.labelEn : stat.labelBn}
                </dd>
                <p className="text-[10px] text-text-muted mt-1 leading-normal font-medium">
                  {currentLang === "EN" ? stat.descriptionEn : stat.descriptionBn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
