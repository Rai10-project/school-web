import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import AboutUs from "./components/AboutUs";
import AcademicPrograms from "./components/AcademicPrograms";
import Admissions from "./components/Admissions";
import ResultsPortal from "./components/ResultsPortal";
import NoticeBoard from "./components/NoticeBoard";
import Gallery from "./components/Gallery";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
import PortalPage from "./components/auth/PortalPage";

export default function App() {
  const [lang, setLang] = useState<"EN" | "BN">("EN");
  const [activeSection, setActiveSection] = useState("home");
  const [showPortal, setShowPortal] = useState(false);

  // Auto scroll to top when toggling the Portal page overlay mode
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [showPortal]);

  // Smooth scroll helper
  const handleNavigate = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset navbar position height
      const yOffset = -72; 
      const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveSection(sectionId);
    }
  };

  // High fidelity scroll IntersectionObserver to highlight navbar accurately
  useEffect(() => {
    const sections = ["home", "about", "academic", "admission", "results", "notices", "gallery", "contact"];
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (showPortal) {
    return (
      <PortalPage 
        currentLang={lang} 
        setLang={setLang} 
        onExit={() => setShowPortal(false)} 
        onNavigateSection={(sectionId) => handleNavigate(sectionId)}
      />
    );
  }

  return (
    <div className="relative min-h-screen selection:bg-accent-primary/40 selection:text-white dark-gradient scroll-smooth">
      {/* Sticky Premium Header navigation */}
      <Navbar 
        currentLang={lang} 
        setLang={setLang} 
        onNavigate={handleNavigate} 
        activeSection={activeSection} 
        onPortalClick={() => setShowPortal(true)}
      />

      {/* Main Structural Modules layout */}
      <main className="relative">
        
        {/* Module 1: Centered Symmetrical Hero */}
        <Hero currentLang={lang} onNavigate={handleNavigate} />

        {/* Module 2: Key stats achievements banner */}
        <Stats currentLang={lang} />

        {/* Module 3: About institutional history & Principal statement */}
        <AboutUs currentLang={lang} />

        {/* Module 4: Curriculum departments split */}
        <AcademicPrograms currentLang={lang} onNavigate={handleNavigate} />

        {/* Module 5: Admissions Online enrollment requesting ticket */}
        <Admissions currentLang={lang} />

        {/* Module 6: Live Board exam results checking engine */}
        <ResultsPortal currentLang={lang} />

        {/* Module 7: Expandable Notice circular board alerts */}
        <NoticeBoard currentLang={lang} />

        {/* Module 8: Workstations Gallery & Class Lab showcase Lightbox */}
        <Gallery currentLang={lang} />

        {/* Module 9: Help helpline connections, feedback form, and FAQs accordions */}
        <ContactUs currentLang={lang} />

      </main>

      {/* Footer copyright, Quick link grids, subtle Islamic outline pattern */}
      <Footer currentLang={lang} onNavigate={handleNavigate} />
    </div>
  );
}
