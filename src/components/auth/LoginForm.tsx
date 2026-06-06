import React, { useState } from "react";
import { Mail, Phone, Lock, Eye, EyeOff, ShieldCheck, HelpCircle } from "lucide-react";

interface LoginFormProps {
  currentLang: "EN" | "BN";
  onSuccess: (fullName: string) => void;
  onSwitchRegister: () => void;
  onStepChange: (step: number) => void;
}

export default function LoginForm({ currentLang, onSuccess, onSwitchRegister, onStepChange }: LoginFormProps) {
  const [credentials, setCredentials] = useState({ identifier: "", password: "" });
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLoginFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    
    if (!credentials.identifier || !credentials.password) {
      setLoginError(
        currentLang === "EN" 
          ? "Please fill up all fields." 
          : "দয়া করে দুটি ক্ষেত্রই পূরণ করুন।"
      );
      return;
    }

    setLoading(true);
    onStepChange(2); // Progress stepper
    
    setTimeout(() => {
      setLoading(false);
      // Let's provide some premium mock verification check as requested
      const idStr = credentials.identifier.trim();
      const passStr = credentials.password;

      // Students
      if (idStr === "125432" || idStr === "student@cnih.edu.bd" || idStr === "01715123456") {
        onStepChange(4);
        onSuccess("Tahsan Howlader (Class 10 Student)");
      } 
      // Teachers
      else if (idStr === "head1979" || idStr === "omar@cnih.edu.bd") {
        onStepChange(4);
        onSuccess("Omar Faruk (Headmaster & Founder)");
      } 
      // General registration simulated matching
      else if (idStr.toLowerCase().includes("guest") || idStr.toLowerCase().includes("visitor") || idStr.includes("@")) {
        onStepChange(4);
        onSuccess(`${idStr.split("@")[0]} (Verified Account)`);
      }
      else {
        onStepChange(1);
        setLoginError(
          currentLang === "EN"
            ? "Invalid ID/Email or Password. Student Roll '125432', Headmaster user 'head1979'."
            : "ভুল আইডি বা পাসওয়ার্ড। শিক্ষার্থীর জন্য '125432', প্রধান শিক্ষকের জন্য 'head1979' লিংক ট্রাই করুন।"
        );
      }
    }, 1500);

  };

  return (
    <div className="space-y-6">
      
      {loginError && (
        <div className="p-3 bg-red-950/40 border border-red-500/20 text-red-400 text-xs rounded-xl flex items-center gap-2.5 animate-shake">
          <span className="text-sm">⚠️</span>
          <p className="leading-snug">{loginError}</p>
        </div>
      )}

      <form onSubmit={handleLoginFormSubmit} className="space-y-5">
        
        {/* Email or phone id field */}
        <div className="space-y-2">
          <label className="block text-[11px] font-bold text-text-secondary uppercase tracking-widest">
            {currentLang === "EN" ? "School ID, Email, or Mobile" : "স্কুল আইডি / ইমেইল / মোবাইল"}
          </label>
          <div className="relative group/field">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within/field:text-accent-primary transition-colors">
              <Mail className="w-4 h-4" />
            </div>
            <input 
              type="text"
              required
              value={credentials.identifier}
              onChange={(e) => setCredentials(e.target.value)}
              placeholder={currentLang === "EN" ? "e.g., Roll 125432 or email" : "যেমন: রোল নম্বর বা ইমেইল আইডি"}
              className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary pl-10 pr-4 py-3 rounded-xl text-xs outline-none transition-all placeholder-text-muted"
            />
          </div>
        </div>

        {/* Secure Password field with show/hide toggle */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="block text-[11px] font-bold text-text-secondary uppercase tracking-widest">
              {currentLang === "EN" ? "Secure Password" : "পাসওয়ার্ড"}
            </label>
            <button
              type="button"
              onClick={() => {
                alert(currentLang === "EN" 
                  ? "Password reset code sent to linked mobile carrier!" 
                  : "আপনার নিবন্ধিত মোবাইলে পাসওয়ার্ড কোড পাঠানো হয়েছে!"
                );
              }}
              className="text-[10px] text-highlight-gold font-bold hover:underline"
            >
              {currentLang === "EN" ? "Forgot Password?" : "পাসওয়ার্ড ভুলে গেছেন?"}
            </button>
          </div>
          <div className="relative group/field">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted group-focus-within/field:text-accent-primary transition-colors">
              <Lock className="w-4 h-4" />
            </div>
            <input 
              type={showPassword ? "text" : "password"}
              required
              value={credentials.password}
              onChange={(e) => setCredentials(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-bg-primary border border-white/10 focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 text-text-primary pl-10 pr-10 py-3 rounded-xl text-xs outline-none transition-all placeholder-text-muted"
            />
            {/* Show Password toggle */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-text-muted hover:text-white cursor-pointer"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Remember me alignment */}
        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-[11px] font-semibold text-text-secondary cursor-pointer select-none">
            <input 
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded bg-bg-primary border-white/10 accent-accent-primary cursor-pointer"
            />
            <span>{currentLang === "EN" ? "Remember Me on this browser" : "এই ব্রাউজারে লগইন মনে রাখুন"}</span>
          </label>
        </div>

        {/* Action button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-95 text-white font-extrabold tracking-wider text-xs uppercase rounded-xl transition-all shadow-lg shadow-purple-900/30 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
        >
          {loading ? (
            <>
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              <span>{currentLang === "EN" ? "Verifying Session..." : "অ্যাক্সেস পোর্টাল চেক হচ্ছে..."}</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4 text-highlight-gold" />
              <span>{currentLang === "EN" ? "Login to Dashboard" : "একাডেমিক ড্যাশবোর্ডে লগইন করুন"}</span>
            </>
          )}
        </button>

        {/* Social Proof statement */}
        <p className="text-[10px] text-text-muted text-center italic leading-normal">
          🔒 {currentLang === "EN" 
            ? "Use your registered school account credentials to continue" 
            : "সংরক্ষিত ডাটা সিকিউরিটি বজায় রাখার স্বার্থে নিবন্ধিত আইডি ব্যবহার করুন।"}
        </p>

      </form>
      
      {/* Footer toggle registration */}
      <div className="text-center pt-4 border-t border-white/5">
        <p className="text-xs text-text-secondary">
          {currentLang === "EN" ? "New to the academic portal?" : "বিদ্যালয়ের পোর্টালে নতুন?"}{" "}
          <button 
            onClick={onSwitchRegister}
            className="text-highlight-gold font-black hover:underline cursor-pointer"
          >
            {currentLang === "EN" ? "Create a Secure Account" : "নতুন অ্যাকাউন্ট খুলুন"}
          </button>
        </p>
      </div>

    </div>
  );
}
