import React, { useState } from "react";
import { 
  ArrowRight, CheckCircle, FileText, Smartphone, Calendar, GraduationCap, 
  UserCheck, Printer, RefreshCw, Sparkles, BookOpen, Clock 
} from "lucide-react";
import { SCHOOL_INFO } from "../data";
import { AdmissionForm } from "../types";

interface AdmissionsProps {
  currentLang: "EN" | "BN";
}

export default function Admissions({ currentLang }: AdmissionsProps) {
  const [submitting, setSubmitting] = useState(false);
  const [submittedForm, setSubmittedForm] = useState<AdmissionForm | null>(null);
  const [admissionId, setAdmissionId] = useState("");
  const [formData, setFormData] = useState<AdmissionForm>({
    studentName: "",
    fatherName: "",
    motherName: "",
    mobileNumber: "",
    selectedClass: "Class 6",
    department: "General",
    birthDate: "",
    bengaliMedium: true,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      bengaliMedium: e.target.checked,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulate validation and processing
    setTimeout(() => {
      const generatedId = `CNIH-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      setAdmissionId(generatedId);
      setSubmittedForm(formData);
      setSubmitting(false);
    }, 1500);
  };

  const resetForm = () => {
    setSubmittedForm(null);
    setAdmissionId("");
    setFormData({
      studentName: "",
      fatherName: "",
      motherName: "",
      mobileNumber: "",
      selectedClass: "Class 6",
      department: "General",
      birthDate: "",
      bengaliMedium: true,
    });
  };

  return (
    <section 
      id="admission" 
      className="py-20 bg-bg-primary relative overflow-hidden border-b border-white/5"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-950/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-xs uppercase font-bold text-highlight-gold tracking-widest flex items-center justify-center gap-1.5">
            <UserCheck className="w-4 h-4 text-emerald-500" />
            {currentLang === "EN" ? "Join Our Academy" : "অনলাইন ভর্তি পেমেন্ট ও রেজিষ্ট্রেশন"}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mt-3 tracking-tight">
            {currentLang === "EN" ? "Admission Registration Portal 2026" : "অনলাইন ভর্তি আবেদন ফরম ২০২৬"}
          </h2>
          <div className="h-[2px] w-12 bg-emerald-500 mx-auto mt-4 rounded-full"></div>
          <p className="text-xs text-text-secondary mt-3 max-w-xl mx-auto leading-relaxed">
            {currentLang === "EN" 
              ? "Enrolling outstanding minds from Class 6 to 10. Complete the primary intake assessment voucher application form accurately below."
              : "২০২৬ শিক্ষাবর্ষে ৬ষ্ঠ থেকে ১০ম শ্রেণীতে ভর্তির প্রাথমিক আবেদন ফরম। ফর্মটি নির্ভুলভাবে পূরণ করে সাবমিট করুন ও রশিদটি প্রিন্ট করে সংরক্ষণ করুন।"}
          </p>
        </div>

        {/* Two Columns Grid: Admission Requirements (Left) & Dynamic Form (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mt-6">
          
          {/* LEFT COLUMN: Eligibility guidelines */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="bg-bg-card border border-white/5 p-6 rounded-2xl">
              <h3 className="text-sm sm:text-base font-bold text-text-primary mb-4 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-highlight-gold" />
                {currentLang === "EN" ? "Ineligibility & Instructions" : "ভর্তির শর্তাবলী ও নির্দেশনা"}
              </h3>
              
              <ul className="space-y-4 text-xs text-text-secondary leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="text-[#0F6B50] font-bold">1.</span>
                  <div>
                    <span className="font-semibold text-text-primary">{currentLang === "EN" ? "Age Pre-Requisites:" : "বয়সসীমা:"}</span>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">{currentLang === "EN" ? "Candidate minimum age eligibility matches standard board specifications." : "সরকারি বিধিমালা অনুযায়ী নির্ধারিত বয়সসীমা প্রযোজ্য হবে।"}</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0F6B50] font-bold">2.</span>
                  <div>
                    <span className="font-semibold text-text-primary">{currentLang === "EN" ? "Required Documentation:" : "প্রয়োজনীয় কাগজপত্র:"}</span>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">{currentLang === "EN" ? "Bring certified Birth Registration Certificates and Academic Transfer certificates." : "অনলাইন জন্ম নিবন্ধন সনদ এবং পূর্ববর্তী শ্রেণীর ট্রান্সক্রিপ্ট অফিসে জমা দিতে হবে।"}</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-[#0F6B50] font-bold">3.</span>
                  <div>
                    <span className="font-semibold text-text-primary">{currentLang === "EN" ? "Academic Branches Available:" : "বিভাগীয় পছন্দ:"}</span>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">{currentLang === "EN" ? "Commerce, Science, and Arts are available from Class 9 onwards." : "৯ম শ্রেণীর ক্ষেত্রে বিজ্ঞান, ব্যবসায় শিক্ষা ও মানবিক শাখার যেকোনো একটি নির্বাচন করা যাবে।"}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* Timetable/Deadlines card */}
            <div className="bg-gradient-to-br from-[#111833] to-[#1B2444] border border-white/5 p-6 rounded-2xl relative">
              <h3 className="text-xs uppercase font-bold text-highlight-gold tracking-widest mb-4 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-500 animate-pulse" />
                {currentLang === "EN" ? "Key Dates & Deadlines" : "ভর্তি সংক্রান্ত গুরুত্বপূর্ন সময়সূচী"}
              </h3>
              
              <div className="space-y-3.5">
                <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                  <span className="text-text-secondary">{currentLang === "EN" ? "Online Registration Starts:" : "অনলাইন আবেদন শুরু:"}</span>
                  <span className="font-bold text-white">June 15, 2026</span>
                </div>
                <div className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                  <span className="text-text-secondary">{currentLang === "EN" ? "Online Registration Ends:" : "আবেদন জমাদানের শেষ তারিখ:"}</span>
                  <span className="font-bold text-white">August 15, 2026</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-text-secondary">{currentLang === "EN" ? "Selection Test Briefing:" : "ভর্তি পরীক্ষা ও মৌখিক ভাইভা:"}</span>
                  <span className="font-bold text-amber-400">August 20, 2026</span>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Form with Successful receipt feedback */}
          <div className="lg:col-span-7">
            
            {submittedForm ? (
              /* High fidelity Confirmation Ticket receipt container */
              <div className="bg-bg-card border-2 border-emerald-500/30 p-6 sm:p-8 rounded-3xl shadow-2xl relative overlay-geometric animate-scale-up">
                <div className="absolute top-5 right-5 font-mono text-[10px] bg-emerald-950/40 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-full uppercase font-bold flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 bg-emerald-400 rounded-full animate-ping"></span>
                  {currentLang === "EN" ? "Success" : "সফল"}
                </div>

                <div className="text-center pb-6 border-b border-white/10 mb-6">
                  <div className="w-12 h-12 bg-emerald-950 text-emerald-400 rounded-full mx-auto flex items-center justify-center text-xl mb-3 border border-emerald-500/20">
                    ✓
                  </div>
                  <h3 className="text-md sm:text-lg font-bold text-text-primary">
                    {currentLang === "EN" ? "Application Registration Secured!" : "আবেদন সফলভাবে গৃহীত হয়েছে!"}
                  </h3>
                  <p className="text-xs text-text-muted mt-1 font-medium select-all">
                    {currentLang === "EN" ? `Assigned Temporary Roll ID: ${admissionId}` : `প্রাথমিক আবেদন রশিদ নম্বর: ${admissionId}`}
                  </p>
                </div>

                {/* Printable receipt specifics */}
                <div id="print-receipt-section" className="space-y-4">
                  <div className="p-4 bg-bg-primary/75 rounded-2xl border border-white/5 space-y-3">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">{currentLang === "EN" ? "Student Name" : "শিক্ষার্থীর নাম"}</p>
                        <p className="font-bold text-white mt-0.5">{submittedForm.studentName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">{currentLang === "EN" ? "Applied Class" : "আবেদনকৃত শ্রেণী"}</p>
                        <p className="font-bold text-highlight-gold mt-0.5">{submittedForm.selectedClass} ({submittedForm.department})</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs border-t border-white/5 pt-2.5">
                      <div>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">{currentLang === "EN" ? "Father's Name" : "পিতার নাম"}</p>
                        <p className="font-semibold text-white mt-0.5">{submittedForm.fatherName}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">{currentLang === "EN" ? "Mother's Name" : "মাতার নাম"}</p>
                        <p className="font-semibold text-white mt-0.5">{submittedForm.motherName}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs border-t border-white/5 pt-2.5">
                      <div>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">{currentLang === "EN" ? "Contact Number" : "অভিভাবকের মোবাইল"}</p>
                        <p className="font-semibold text-white mt-0.5">{submittedForm.mobileNumber}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-text-muted uppercase tracking-wider">{currentLang === "EN" ? "Date of Birth" : "জন্ম তারিখ"}</p>
                        <p className="font-semibold text-white mt-0.5">{submittedForm.birthDate || "N/A"}</p>
                      </div>
                    </div>
                  </div>

                  {/* Voucher bar detail code simulator */}
                  <div className="flex flex-col items-center justify-center py-4 bg-white/[0.02] border border-dashed border-white/10 rounded-xl">
                    <div className="flex gap-1 items-center justify-center h-8 opacity-60">
                      {[1, 2, 4, 1, 3, 2, 4, 3, 2, 4, 2, 1, 3, 2, 4, 2].map((w, i) => (
                        <div 
                          key={i} 
                          className="bg-text-primary h-full rounded"
                          style={{ width: `${w * 1.5}px` }}
                        ></div>
                      ))}
                    </div>
                    <span className="text-[9px] text-text-muted font-mono mt-1.5 uppercase select-none">
                      ★ security verification key: {admissionId} ★
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <button 
                    onClick={() => window.print()}
                    className="flex-1 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/10 rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-amber-500" />
                    <span>{currentLang === "EN" ? "Print Registration Slippy" : "আবেদন রশিদ প্রিন্ট করুন"}</span>
                  </button>
                  <button 
                    onClick={resetForm}
                    className="flex-1 py-2.5 bg-accent-primary hover:bg-accent-primary/95 text-white rounded-xl text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>{currentLang === "EN" ? "Apply for another" : "নতুন আবেদন করুন"}</span>
                  </button>
                </div>
              </div>
            ) : (
              /* Dynamic Form panel */
              <div className="bg-bg-card border border-white/5 rounded-3xl p-6 sm:p-8 shadow-2xl relative">
                
                <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                        {currentLang === "EN" ? "Full Name of Student" : "শিক্ষার্থীর সম্পূর্ণ নাম (বাংলা/ইংরেজি)"}
                      </label>
                      <input 
                        type="text"
                        name="studentName"
                        required
                        placeholder={currentLang === "EN" ? "e.g., Yeasin Ahmed" : "যেমন: ইয়াসিন আহমেদ"}
                        value={formData.studentName}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3.5 py-2 rounded-xl text-xs outline-none transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                        {currentLang === "EN" ? "Admission Mobile Number" : "যোগাযোগের মোবাইল নম্বর"}
                      </label>
                      <div className="relative">
                        <Smartphone className="absolute left-3 top-2.5 w-4 h-4 text-text-muted" />
                        <input 
                          type="tel"
                          name="mobileNumber"
                          required
                          placeholder="017XXXXXXXX"
                          pattern="^(?:\+88|88)?(01[3-9]\d{8})$"
                          value={formData.mobileNumber}
                          onChange={handleInputChange}
                          className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary pl-9 pr-3.5 py-2 rounded-xl text-xs outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                        {currentLang === "EN" ? "Father's Legal Name" : "পিতার নাম"}
                      </label>
                      <input 
                        type="text"
                        name="fatherName"
                        required
                        placeholder={currentLang === "EN" ? "Father's name" : "পিতার সম্পূর্ণ নাম"}
                        value={formData.fatherName}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3.5 py-2 rounded-xl text-xs outline-none transition-colors"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                        {currentLang === "EN" ? "Mother's Legal Name" : "মাতার নাম"}
                      </label>
                      <input 
                        type="text"
                        name="motherName"
                        required
                        placeholder={currentLang === "EN" ? "Mother's name" : "মাতার সম্পূর্ণ নাম"}
                        value={formData.motherName}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3.5 py-2 rounded-xl text-xs outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                        {currentLang === "EN" ? "Target Class" : "ভর্তির শ্রেণী পছন্দ"}
                      </label>
                      <select
                        name="selectedClass"
                        value={formData.selectedClass}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none transition-colors"
                      >
                        <option value="Class 6">{currentLang === "EN" ? "Class 6" : "৬ষ্ঠ শ্রেণী"}</option>
                        <option value="Class 7">{currentLang === "EN" ? "Class 7" : "৭ম শ্রেণী"}</option>
                        <option value="Class 8">{currentLang === "EN" ? "Class 8" : "৮ম শ্রেণী"}</option>
                        <option value="Class 9">{currentLang === "EN" ? "Class 9" : "৯ম শ্রেণী"}</option>
                        <option value="Class 10">{currentLang === "EN" ? "Class 10" : "১০ম শ্রেণী"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                        {currentLang === "EN" ? "Department Option" : "শাখা নির্বাচন (৯ম/১০ম)"}
                      </label>
                      <select
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none transition-colors"
                      >
                        <option value="General">{currentLang === "EN" ? "General (Class 6-8)" : "সাধারণ (৬ষ্ঠ-৮ম)"}</option>
                        <option value="Science">{currentLang === "EN" ? "Science Branch" : "বিজ্ঞান বিভাগ"}</option>
                        <option value="Commerce">{currentLang === "EN" ? "Commerce Branch" : "ব্যবসায় শিক্ষা বিভাগ"}</option>
                        <option value="Arts">{currentLang === "EN" ? "Humanities Branch" : "মানবিক বিভাগ"}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-text-secondary font-bold mb-1.5">
                        {currentLang === "EN" ? "Date of Birth" : "জন্ম তারিখ (সনদ অনুযায়ী)"}
                      </label>
                      <div className="relative">
                        <input 
                          type="date"
                          name="birthDate"
                          required
                          value={formData.birthDate}
                          onChange={handleInputChange}
                          className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3.5 py-2 rounded-xl text-xs outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Bengali medium check */}
                  <div className="py-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-text-secondary cursor-pointer">
                      <input 
                    type="checkbox"
                    checked={formData.bengaliMedium}
                    onChange={handleCheckboxChange}
                    className="w-4 h-4 rounded bg-bg-primary border-white/10 focus:ring-0 cursor-pointer"
                  />
                  <span>{currentLang === "EN" ? "I conform to study in Bengali National Curriculum Board" : "আমি জাতীয় শিক্ষাক্রম (বাংলা মাধ্যম) অনুযায়ী পড়াশোনা করতে ইচ্ছুক"}</span>
                </label>
              </div>

              <button 
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-highlight-gold hover:opacity-95 text-bg-primary rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-highlight-gold/15 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin text-bg-primary" />
                    <span>{currentLang === "EN" ? "Storing Data Profile..." : "আবেদন ডাটা কানেক্ট করা হচ্ছে..."}</span>
                  </>
                ) : (
                  <>
                    <span>{currentLang === "EN" ? "Submit Online Intake Application" : "অনলাইন ভর্তি আবেদন জমা দিন"}</span>
                    <ArrowRight className="w-4 h-4 text-bg-primary stroke-[3]" />
                  </>
                )}
              </button>

                  <div className="text-center pt-2">
                    <p className="text-[10px] text-text-muted">
                      🔐 {currentLang === "EN" ? "Standard SSL encryption protects candidate detail compliance." : "আপনার পেশকৃত সকল ডাটা নিরাপদ সার্ভারে এনক্রিপ্টেড উপায়ে সংরক্ষিত থাকবে।"}
                    </p>
                  </div>

                </form>
              </div>
            )}
            
          </div>

        </div>

      </div>
    </section>
  );
}
