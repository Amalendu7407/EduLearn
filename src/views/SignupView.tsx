import React, { useState } from "react";
import { Mail, Lock, User, UserPlus, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface SignupViewProps {
  setView: (view: string) => void;
}

export default function SignupView({ setView }: SignupViewProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim()) {
      setErrorMessage("Please input your full legal student name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please input a valid registered email address.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Your password must contain at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match. Please re-enter.");
      return;
    }
    if (!agreeTerms) {
      setErrorMessage("You must agree to the Terms & Conditions.");
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setView("login");
    }, 2500);
  };

  return (
    <div
      id="signup-view"
      className="relative flex justify-center items-center py-20 min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: 'url("https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=compress&cs=tinysrgb&w=1280")'
      }}
    >
      {/* Visual Overlay */}
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs"></div>

      <div className="relative z-10 w-full max-w-md px-4">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white">
          <h2 className="text-2xl font-extrabold text-center tracking-tight mb-1">Create EduLearn Account</h2>
          <p className="text-center text-xs text-slate-200 mb-8 max-w-xs mx-auto">
            Build your professional student profile and access multi-module syllabus guides.
          </p>

          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-3"
            >
              <div className="h-12 w-12 rounded-full bg-green-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-green-500/25">
                <CheckCircle className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold">Successfully Registered</h3>
              <p className="text-xs text-slate-200">
                Accrediting your credentials... Navigating to login portal.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSignup} className="space-y-4" id="signup-credentials-form">
              {errorMessage && (
                <div className="flex items-center gap-2 p-3 bg-red-500/15 border border-red-500/30 rounded-xl text-xs text-red-200 font-medium">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Full legal name */}
              <div className="relative">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1.5 tracking-wider font-sans">Full Legal Name</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="e.g. Arjun Mehta"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                    id="signup-form-fullname"
                  />
                  <User className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
              </div>

              {/* Email Address */}
              <div className="relative">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1.5 tracking-wider">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="e.g. name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                    id="signup-form-email"
                  />
                  <Mail className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
              </div>

              {/* Password */}
              <div className="relative">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1.5 tracking-wider">Secret Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Password (min 6 characters)"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                    id="signup-form-password"
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1.5 tracking-wider">Confirm Password</label>
                <div className="relative">
                  <input
                    type="password"
                    placeholder="Re-type your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                    id="signup-form-confirmpass"
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
              </div>

              {/* Agree checklist */}
              <div className="pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="rounded border-white/10 bg-white/5 text-blue-600 focus:ring-0 focus:ring-offset-0"
                  />
                  <span className="text-xs text-slate-200">
                    I agree to the <span className="underline font-semibold cursor-pointer">Terms & Conditions</span>
                  </span>
                </label>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-white hover:bg-slate-50 text-slate-900 font-bold rounded-xl text-xs transition-colors shadow-lg cursor-pointer"
                id="signup-form-submit-btn"
              >
                <UserPlus className="h-4 w-4" />
                Create Account
              </button>

              {/* Redirect link */}
              <div className="text-center text-xs text-slate-300 pt-4">
                <span>Already have an account? </span>
                <button
                  type="button"
                  onClick={() => setView("login")}
                  className="font-bold underline text-white hover:text-blue-200 cursor-pointer"
                >
                  Login?
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
