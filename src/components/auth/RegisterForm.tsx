import React, { useState } from "react";
import { User, Mail, Phone, Lock, Eye, EyeOff, ShieldAlert, CheckSquare, Sparkles, MapPin, IdCard, BookOpen, Users } from "lucide-react";

interface RegisterFormProps {
  currentLang: "EN" | "BN";
  onSuccess: (fullName: string) => void;
  onSwitchLogin: () => void;
  onStepChange: (step: number) => void;
}

type UserRole = "student" | "parent" | "teacher" | "visitor";

export default function RegisterForm({ currentLang, onSuccess, onSwitchLogin, onStepChange }: RegisterFormProps) {
  const [role, setRole] = useState<UserRole>("student");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    address: "",
    roleDetails: {
      studentId: "",
      classLevel: "6",
      rollNo: "",
      teacherSubject: "",
      teacherPin: "",
      parentChildName: "",
      parentChildRoll: "",
      parentRelationship: "father",
      visitorPurpose: "",
      visitorOrg: ""
    }
  });

  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [errorStatus, setErrorStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRoleChange = (newRole: UserRole) => {
    setRole(newRole);
    onStepChange(3); // Update stepper to state 3 (role selection)
  };

  const updateRoleDetail = (key: string, val: string) => {
    setFormData(prev => ({
      ...prev,
      roleDetails: {
        ...prev.roleDetails,
        [key]: val
      }
    }));
  };

  const handleRegistrationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorStatus("");

    if (!formData.fullName || !formData.email || !formData.phone || !formData.password || !formData.confirmPassword) {
      setErrorStatus(currentLang === "EN" ? "Please fill out all mandatory fields." : "দয়া করে সকল বাধ্যতামূলক ঘর পূরণ করুন।");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrorStatus(currentLang === "EN" ? "Passwords do not match." : "দুটো পাসওয়ার্ড মেলেনি। আবার পরীক্ষা করুন।");
      return;
    }

    if (!agreeTerms) {
      setErrorStatus(currentLang === "EN" ? "You must agree to the Secure Academic Usage policies." : "একাডেমিক সিকিউরিটি নীতিমালাতে সম্মতি প্রদান আবশ্যক।");
      return;
    }

    setLoading(true);
    // Move tracker step to step 2 (Verification)
    onStepChange(2);

    setTimeout(() => {
      setLoading(false);
      onStepChange(4); // Finished
      onSuccess(`${formData.fullName} (${role.toUpperCase()})`);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      
      {errorStatus && (
        <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2.5 animate-shake">
          <span className="text-sm">⚠️</span>
          <p className="leading-snug">{errorStatus}</p>
        </div>
      )}

      {/* Role Selection Interactive Grid */}
      <div className="space-y-2">
        <label className="block text-[11px] font-bold text-text-secondary uppercase tracking-widest">
          {currentLang === "EN" ? "Select Your Website Account Role" : "পোর্টালে আপনার ভূমিকা নির্বাচন করুন"}
        </label>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(["student", "parent", "teacher", "visitor"] as UserRole[]).map((r) => {
            const isActive = role === r;
            const labelsEn: Record<UserRole, string> = { student: "Student", parent: "Parent", teacher: "Teacher", visitor: "Visitor" };
            const labelsBn: Record<UserRole, string> = { student: "শিক্ষার্থী", parent: "অভিভাবক", teacher: "শিক্ষক", visitor: "শুভাকাঙ্ক্ষী" };
            
            return (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleChange(r)}
                className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                  isActive 
                    ? "bg-[#7C3AED]/15 border-[#7C3AED] text-[#7C3AED] shadow-md shadow-purple-900/10" 
                    : "bg-bg-primary border-white/5 text-[#94A3B8] hover:border-white/10 hover:text-white"
                }`}
              >
                <span className="text-base select-none">
                  {r === "student" ? "🎓" : r === "parent" ? "👪" : r === "teacher" ? "👨‍🏫" : "💼"}
                </span>
                <span className="text-[10px] tracking-wide">
                  {currentLang === "EN" ? labelsEn[r] : labelsBn[r]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleRegistrationSubmit} className="space-y-4">
        
        {/* Core details cluster */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {currentLang === "EN" ? "Full Name" : "পূর্ণ নাম"}
            </label>
            <div className="relative group/field">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within/field:text-accent-primary transition-colors">
                <User className="w-3.5 h-3.5" />
              </div>
              <input 
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                placeholder={currentLang === "EN" ? "e.g., Tahsan Karim" : "যেমন: তাহসান করিম"}
                className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary pl-9 pr-3 py-2.5 rounded-xl text-xs outline-none transition-all"
              />
            </div>
          </div>

          {/* Email address */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {currentLang === "EN" ? "Email Address" : "ইমেইল ঠিকানা"}
            </label>
            <div className="relative group/field">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within/field:text-accent-primary transition-colors">
                <Mail className="w-3.5 h-3.5" />
              </div>
              <input 
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="e.g., mail@example.com"
                className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary pl-9 pr-3 py-2.5 rounded-xl text-xs outline-none transition-all"
              />
            </div>
          </div>

          {/* Mobile phone number */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {currentLang === "EN" ? "Mobile Phone" : "মোবাইল নম্বর"}
            </label>
            <div className="relative group/field">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within/field:text-accent-primary transition-colors">
                <Phone className="w-3.5 h-3.5" />
              </div>
              <input 
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                placeholder="017XXXXXXXX"
                className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary pl-9 pr-3 py-2.5 rounded-xl text-xs outline-none transition-all"
              />
            </div>
          </div>

          {/* Home Address */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {currentLang === "EN" ? "Residential Address" : "বর্তমান ঠিকানা"}
            </label>
            <div className="relative group/field">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within/field:text-accent-primary transition-colors">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <input 
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                placeholder={currentLang === "EN" ? "Bhandaria, Pirojpur" : "ভাণ্ডারিয়া, পিরোজপুর"}
                className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary pl-9 pr-3 py-2.5 rounded-xl text-xs outline-none transition-all"
              />
            </div>
          </div>

        </div>

        {/* Dynamic CONDITIONAL fields based on selected role */}
        <div className="bg-[#111833]/70 border border-white/5 p-4 rounded-2xl space-y-3.5 animate-fade-in">
          
          <div className="flex items-center gap-1.5 text-highlight-gold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#CBD5E1]">
              {role.toUpperCase()} {currentLang === "EN" ? "Onboarding Specifications" : "নির্দিষ্ট অনবোর্ডিং ফিল্ডস"}
            </span>
          </div>

          {/* Student Specific specifications */}
          {role === "student" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "School ID" : "স্কুল আইডি নম্বর"}</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. 1979-325"
                  value={formData.roleDetails.studentId}
                  onChange={(e) => updateRoleDetail("studentId", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Academic Class" : "শ্রেণী স্তর"}</label>
                <select 
                  value={formData.roleDetails.classLevel}
                  onChange={(e) => updateRoleDetail("classLevel", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                >
                  <option value="6">Class Six (৬ষ্ঠ)</option>
                  <option value="7">Class Seven (৭ম)</option>
                  <option value="8">Class Eight (৮ম)</option>
                  <option value="9">Class Nine (৯ম)</option>
                  <option value="10">Class Ten (১০ম)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Roll Number" : "রোল নম্বর"}</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. 12"
                  value={formData.roleDetails.rollNo}
                  onChange={(e) => updateRoleDetail("rollNo", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>
            </div>
          )}

          {/* Teacher Specific specifications */}
          {role === "teacher" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Specialization Subject" : "প্রিয় শিক্ষণ বিষয়"}</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g., General Mathematics"
                  value={formData.roleDetails.teacherSubject}
                  onChange={(e) => updateRoleDetail("teacherSubject", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Registered Teacher PIN" : "শিক্ষক পিন বা সার্ভিস কোড"}</label>
                <input 
                  type="password"
                  required
                  placeholder="••••••••"
                  value={formData.roleDetails.teacherPin}
                  onChange={(e) => updateRoleDetail("teacherPin", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>
            </div>
          )}

          {/* Parent Specific specifications */}
          {role === "parent" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Child's Registered Name" : "সন্তানের নাম"}</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Sadnan Karim"
                  value={formData.roleDetails.parentChildName}
                  onChange={(e) => updateRoleDetail("parentChildName", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Child's Roll / Grade" : "সন্তানের রোল ও শ্রেণী"}</label>
                <input 
                  type="text"
                  required
                  placeholder="Roll 04, Class 9"
                  value={formData.roleDetails.parentChildRoll}
                  onChange={(e) => updateRoleDetail("parentChildRoll", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Relationship Type" : "সম্পর্ক"}</label>
                <select 
                  value={formData.roleDetails.parentRelationship}
                  onChange={(e) => updateRoleDetail("parentRelationship", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                >
                  <option value="father">Father (পিতা)</option>
                  <option value="mother">Mother (মাতা)</option>
                  <option value="guardian">Legal Guardian (আইনগত অভিভাবক)</option>
                </select>
              </div>
            </div>
          )}

          {/* Visitor specifications */}
          {role === "visitor" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Purpose of Portal Registration" : "পোর্টাল রেজিস্ট্রেশনের উদ্দেশ্য"}</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. Alumni Tracking, Guest"
                  value={formData.roleDetails.visitorPurpose}
                  onChange={(e) => updateRoleDetail("visitorPurpose", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-[#94A3B8] font-bold block uppercase">{currentLang === "EN" ? "Affiliated Organization" : "অধিভুক্ত প্রতিষ্ঠান নাম"}</label>
                <input 
                  type="text"
                  required
                  placeholder="e.g. BISE Board / General Citizen"
                  value={formData.roleDetails.visitorOrg}
                  onChange={(e) => updateRoleDetail("visitorOrg", e.target.value)}
                  className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary text-text-primary px-3 py-2 rounded-xl text-xs outline-none"
                />
              </div>
            </div>
          )}

        </div>

        {/* Passwords layout split line */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          
          {/* Password */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {currentLang === "EN" ? "Enter Secure Password" : "নিরাপদ পাসওয়ার্ড দিন"}
            </label>
            <div className="relative">
              <input 
                type={showPassword ? "text" : "password"}
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                placeholder="••••••••••••"
                className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary px-3.5 py-2.5 rounded-xl text-xs outline-none transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-[#94A3B8] uppercase tracking-wider">
              {currentLang === "EN" ? "Confirm Entry Password" : "পাসওয়ার্ডটি আবার লিখুন"}
            </label>
            <input 
              type={showPassword ? "text" : "password"}
              required
              value={formData.confirmPassword}
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              placeholder="••••••••••••"
              className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary px-3.5 py-2.5 rounded-xl text-xs outline-none transition-all"
            />
          </div>

        </div>

        {/* Agree terms checkpoint */}
        <div className="py-2">
          <label className="flex items-start gap-2.5 text-[11px] text-text-secondary cursor-pointer select-none leading-tight">
            <input 
              type="checkbox"
              required
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4.5 h-4.5 rounded bg-bg-primary border-[#D4A017]/30 text-[#7C3AED] focus:ring-0 cursor-pointer mt-0.5"
            />
            <span>
              {currentLang === "EN" 
                ? "I agree to verify school identity and agree to academic data safety guidelines."
                : "আমি তথ্যের সত্যতা নিশ্চিত করছি এবং স্কুলের সুরক্ষিত উপাত্ত নীতিমালা মেনে চলায় সম্মতি দিচ্ছি।"}
            </span>
          </label>
        </div>

        {/* Actions Button submit registration */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 bg-gradient-to-r from-accent-primary via-accent-secondary to-[#4F46E5] hover:opacity-95 text-white font-black tracking-wider text-xs uppercase rounded-xl transition-all shadow-lg shadow-indigo-900/40 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span>{currentLang === "EN" ? "Submitting Secured Payload..." : "নিরাপদ নিবন্ধন পাঠানো হচ্ছে..."}</span>
            </>
          ) : (
            <>
              <Sparkles className="w-4 h-4 text-highlight-gold" />
              <span>{currentLang === "EN" ? "Create Academic Account" : "নতুন একাউন্ট নিবন্ধন সম্পন্ন করুন"}</span>
            </>
          )}
        </button>

      </form>

      {/* Already registered switch links toggle */}
      <div className="text-center pt-3 border-t border-white/5">
        <p className="text-xs text-text-secondary">
          {currentLang === "EN" ? "Already registered your website account?" : "ইতিমধ্যেই একাডেমিক অ্যাকাউন্ট রয়েছে?"}{" "}
          <button 
            onClick={onSwitchLogin}
            className="text-highlight-gold font-black hover:underline cursor-pointer font-sans"
          >
            {currentLang === "EN" ? "Log In Here" : "লগইন করুন"}
          </button>
        </p>
      </div>

    </div>
  );
}
