import React, { useState } from "react";
import { Image, X, AlignJustify, Compass, Eye, Laptop } from "lucide-react";
import { GALLERY_DATA } from "../data";
import { GalleryItem } from "../types";

interface GalleryProps {
  currentLang: "EN" | "BN";
}

export default function Gallery({ currentLang }: GalleryProps) {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filterOptions = [
    { id: "All", en: "All Facilities", bn: "সব ছবি" },
    { id: "facility", en: "Workstations & Lab", bn: "কম্পিউটার ল্যাব ও ল্যান্ডমার্ক" },
    { id: "academic", en: "Classrooms & Campus", bn: "ক্লাসরুম ও পরিবেশ" },
    { id: "event", en: "Events & Festivals", bn: "সাংস্কৃতিক অনুষ্ঠান ও খেলাধুলা" }
  ];

  const filteredGallery = GALLERY_DATA.filter(
    (item) => activeFilter === "All" || item.type === activeFilter
  );

  return (
    <section 
      id="gallery" 
      className="py-20 bg-bg-secondary relative overflow-hidden border-b border-white/5"
    >
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold text-highlight-gold tracking-widest flex items-center justify-center gap-1.5">
            <Image className="w-4 h-4 text-amber-500" />
            {currentLang === "EN" ? "CAMPUS VISUAL INSIGHTS" : "ক্যাম্পাস গ্যালারি ও সুবিধা"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mt-3 tracking-tight">
            {currentLang === "EN" ? "Explore Our Advanced Facilities" : "আমাদের উন্নত সুযোগ-সুবিধা ও অর্জন সমূহ"}
          </h2>
          <div className="h-[2px] w-12 bg-amber-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-xs text-text-secondary mt-3">
            {currentLang === "EN"
              ? "Glimpses of modern digital infrastructures, collaborative classroom environments, and major prize-giving moments celebrating student triumphs."
              : "এক নজরে আমাদের সুপ্রশস্ত কম্পিউটার ল্যাব, ক্লাস রুম এবং শিক্ষার্থীদের গৌরবোজ্জ্বল মুহুর্তের কিছু স্থিরচিত্র।"}
          </p>
        </div>

        {/* Filter categories tabs panel */}
        <div className="flex gap-1.5 overflow-x-auto pb-4 scrollbar-premium snap-x mb-8 justify-center">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveFilter(opt.id)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border snap-center cursor-pointer ${
                activeFilter === opt.id
                  ? "bg-accent-primary text-white border-accent-primary shadow-lg shadow-accent-primary/25"
                  : "bg-bg-card text-text-secondary hover:text-white hover:bg-bg-surface border-white/5"
              }`}
            >
              {currentLang === "EN" ? opt.en : opt.bn}
            </button>
          ))}
        </div>

        {/* Photographic Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div 
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="bg-bg-card border border-white/5 hover:border-accent-primary/30 p-3 rounded-2xl cursor-pointer group shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="relative rounded-xl overflow-hidden h-44 bg-bg-primary flex items-center justify-center">
                <img 
                  src={item.imageUrl} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    // Fallback visual
                    e.currentTarget.style.display = 'none';
                    const parent = e.currentTarget.parentElement;
                    if (parent) {
                      const fb = document.createElement('div');
                      fb.className = "w-full h-full bg-gradient-to-br from-bg-card to-accent-primary/20 flex flex-col items-center justify-center text-center p-3 text-text-muted";
                      fb.innerHTML = `
                        <div class="p-2 border border-dashed border-white/10 rounded-full mb-2 bg-white/5"><span class="text-sm">💻</span></div>
                        <h5 class="text-[11px] font-bold text-white">${item.title}</h5>
                      `;
                      parent.appendChild(fb);
                    }
                  }}
                />
                
                {/* Click Zoom Trigger Glass element */}
                <div className="absolute inset-0 bg-bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-2 px-3 bg-accent-primary rounded-xl text-white font-bold text-xs flex items-center gap-1.5 shadow-xl scale-95 group-hover:scale-100 transition-transform">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{currentLang === "EN" ? "View Large" : "বড় করে দেখুন"}</span>
                  </div>
                </div>
              </div>

              {/* Text label details */}
              <div className="mt-3">
                <span className="text-[9px] uppercase font-bold text-highlight-gold tracking-widest leading-none">
                  {item.type}
                </span>
                <h4 className="text-xs font-bold text-text-primary tracking-tight mt-1 leading-snug">
                  {item.title}
                </h4>
                <p className="text-[10px] text-text-muted mt-1 leading-normal">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* LIGHTBOX DIALOG POPUP CONTAINER */}
      {selectedImage && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary/95 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-4xl bg-bg-card rounded-2xl border border-white/10 shadow-2xl p-4 sm:p-6 overflow-hidden max-h-[90vh] flex flex-col">
            
            {/* Close trigger */}
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-1.5 text-text-muted hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors z-20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Enlarged graphic image */}
            <div className="flex-1 w-full bg-black/40 rounded-xl overflow-hidden flex items-center justify-center max-h-[60vh]">
              <img 
                src={selectedImage.imageUrl} 
                alt={selectedImage.title} 
                className="max-w-full max-h-[60vh] object-contain rounded-lg"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            {/* Description footer inside light box */}
            <div className="mt-4 pt-4 border-t border-white/5">
              <span className="text-[10px] uppercase font-bold text-highlight-gold tracking-widest bg-white/5 px-2 py-0.5 rounded-md">
                {selectedImage.type}
              </span>
              <h3 className="text-sm sm:text-base font-bold text-white mt-2">
                {selectedImage.title}
              </h3>
              <p className="text-xs text-text-secondary leading-relaxed mt-1">
                {selectedImage.description}
              </p>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
