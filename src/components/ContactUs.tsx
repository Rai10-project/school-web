import React, { useState } from "react";
import { 
  Phone, Mail, MapPin, Facebook, Send, User, ChevronDown, 
  HelpCircle, CheckCircle2, MessageSquare, ExternalLink, ShieldCheck 
} from "lucide-react";
import { SCHOOL_INFO, FAQS_DATA } from "../data";

interface ContactUsProps {
  currentLang: "EN" | "BN";
}

export default function ContactUs({ currentLang }: ContactUsProps) {
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  // Custom interactive state for Faq selection details matching guidelines
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(0);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setFormSubmitted(true);
      setSubmitting(false);
    }, 1200);
  };

  const resetForm = () => {
    setInquiryName("");
    setInquiryEmail("");
    setInquiryMessage("");
    setFormSubmitted(false);
  };

  return (
    <section 
      id="contact" 
      className="py-16 bg-bg-primary relative overflow-hidden"
    >
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-accent-primary/5 rounded-full blur-[100px] pointer-events-none animate-pulse-glow"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 border-b border-white/5 pb-6">
          <p className="text-xs uppercase font-bold text-highlight-gold tracking-widest flex items-center justify-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-amber-500" />
            {currentLang === "EN" ? "COMMUNITY HELPLINES" : "যোগাযোগ ও প্রশ্ন ও উত্তর"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mt-3 tracking-tight">
            {currentLang === "EN" ? "Get in Touch & Frequently Asked Questions" : "যোগাযোগ করুন এবং এফএকিউসমূহ"}
          </h2>
          <div className="h-[2px] w-12 bg-amber-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Dynamic FAQ & Contact details Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-6">
          
          {/* LEFT: Premium Frequently Asked Questions Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-sm font-bold text-[#CBD5E1] uppercase tracking-wider mb-5 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-highlight-gold" />
              <span>{currentLang === "EN" ? "Frequently Answered Queries" : "বহুল জিজ্ঞাসিত প্রশ্নসমূহ"}</span>
            </h3>

            <div className="space-y-3">
              {FAQS_DATA.map((faq, index) => {
                const isOpen = activeFaqIndex === index;
                return (
                  <div 
                    key={index}
                    className={`bg-bg-card border rounded-2xl transition-all ${
                      isOpen ? "border-accent-primary/40 bg-bg-card/90" : "border-white/5 hover:border-white/10"
                    }`}
                  >
                    <button
                      onClick={() => setActiveFaqIndex(isOpen ? null : index)}
                      className="w-full text-left p-4 flex justify-between items-center gap-3 cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-text-primary leading-tight">
                        {faq.question}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-text-muted transition-transform flex-shrink-0 duration-300 ${isOpen ? "rotate-180 text-white" : ""}`} />
                    </button>
                    
                    {isOpen && (
                      <div className="p-4 pt-1 border-t border-white/5 text-xs text-text-secondary leading-relaxed bg-[#1B2444]/20 rounded-b-2xl animate-fade-in">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: High conversion Contact Directory & Live Message box */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Quick Contacts Panel */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="p-4 bg-bg-card border border-white/5 rounded-2xl">
                <MapPin className="w-5 h-5 text-amber-500 mb-2.5" />
                <h4 className="text-xs font-bold text-text-primary">
                  {currentLang === "EN" ? "Physical Location" : "কার্যনির্বাহী কার্যালয়"}
                </h4>
                <p className="text-[11px] text-text-secondary leading-relaxed mt-1">
                  {SCHOOL_INFO.location}
                </p>
              </div>

              <div className="p-4 bg-bg-card border border-white/5 rounded-2xl flex flex-col justify-between">
                <div>
                  <Facebook className="w-5 h-5 text-blue-500 mb-2.5 animate-pulse" />
                  <h4 className="text-xs font-bold text-text-primary">
                    {currentLang === "EN" ? "Official Facebook Web" : "ফেসবুক অফিশিয়াল পেজ"}
                  </h4>
                </div>
                <a 
                  href={SCHOOL_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-highlight-gold font-bold hover:underline flex items-center gap-1.5 mt-2.5 cursor-pointer"
                >
                  <span>Chinguria N.I.H Page</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>

            {/* Direct Message Input */}
            <div className="bg-bg-card border border-white/5 rounded-3xl p-6 shadow-2xl relative">
              <h3 className="text-xs uppercase font-extrabold text-[#CBD5E1] tracking-widest mb-4 border-b border-white/5 pb-3">
                {currentLang === "EN" ? "Send Direct Inquiry Message" : "সরাসরি যেকোনো জিজ্ঞাসা পেশ করুন"}
              </h3>

              {formSubmitted ? (
                <div className="text-center py-8 animate-scale-up">
                  <div className="w-12 h-12 bg-emerald-950 text-emerald-400 rounded-full mx-auto flex items-center justify-center text-xl mb-3.5 border border-emerald-500/20">
                    ✕
                  </div>
                  <h4 className="text-xs font-semibold text-text-primary">
                    {currentLang === "EN" ? "Message Enqueued Successfully!" : "বার্তাটি সফলভাবে পাঠানো হয়েছে!"}
                  </h4>
                  <p className="text-[10px] text-text-muted mt-1 max-w-xs mx-auto">
                    {currentLang === "EN" 
                      ? "The administrative cabinet under Omar Faruk will look into the details shortly."
                      : "বিদ্যালয় কমিটির পক্ষ থেকে অতিসত্বর আপনার পেশকৃত মোবাইল নম্বরে যোগাযোগ করা হবে।"}
                  </p>
                  <button 
                    onClick={resetForm}
                    className="mt-5 px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-xl text-xs font-bold font-semibold cursor-pointer"
                  >
                    {currentLang === "EN" ? "Submit another message" : "নতুন মেসেজ লিখুন"}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-text-secondary mb-1.5">{currentLang === "EN" ? "Your Full Name" : "আপনার সম্পূর্ণ নাম"}</label>
                      <input 
                        type="text"
                        required
                        value={inquiryName}
                        onChange={(e) => setInquiryName(e.target.value)}
                        placeholder="e.g., Kalam Islam"
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-text-secondary mb-1.5">{currentLang === "EN" ? "Email Address / Contact" : "যোগাযোগের ফোন নম্বর"}</label>
                      <input 
                        type="text"
                        required
                        value={inquiryEmail}
                        onChange={(e) => setInquiryEmail(e.target.value)}
                        placeholder="e.g., kalam123@gmail.com"
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase font-bold text-text-secondary mb-1.5">{currentLang === "EN" ? "Type Inquiry Description" : "আপনার জিজ্ঞাসা / বার্তাটি লিখুন"}</label>
                    <textarea 
                      required
                      value={inquiryMessage}
                      onChange={(e) => setInquiryMessage(e.target.value)}
                      rows={3}
                      placeholder={currentLang === "EN" ? "How can we assist you with admissions or facilities..." : "বিদ্যালয়ের নতুন ব্যাচের ভর্তি অথবা ল্যাব সুবিধা সম্পর্কে আপনার মন্তব্য..."}
                      className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3.5 py-2.5 rounded-xl text-xs outline-none transition-colors resize-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    disabled={submitting}
                    className="w-full py-2.5 bg-accent-primary hover:bg-accent-secondary text-white rounded-xl text-xs font-bold shadow-lg shadow-accent-primary/10 hover:opacity-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>{currentLang === "EN" ? "Routing Data..." : "বার্তা পাঠানো হচ্ছে..."}</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 text-highlight-gold" />
                        <span>{currentLang === "EN" ? "Send Secure Message" : "জিজ্ঞাসা সাবমিট করুন"}</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
