import React, { useState } from "react";
import { Mail, Lock, LogIn, AlertCircle, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

interface LoginViewProps {
  setView: (view: string) => void;
}

export default function LoginView({ setView }: LoginViewProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please input a valid registered email address.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Your password must contain at least 6 characters.");
      return;
    }

    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setView("home");
    }, 2500);
  };

  return (
    <div
      id="login-view"
      className="relative flex justify-center items-center py-20 min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: 'url("https://i.pinimg.com/736x/a7/26/26/a7262655be766408821fe9928f610fad.jpg")'
      }}
    >
      {/* Visual Overlay */}
      <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs"></div>

      <div className="relative z-10 w-full max-w-md px-4">
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl text-white">
          <h2 className="text-2xl font-extrabold text-center tracking-tight mb-1">EduLearn Login</h2>
          <p className="text-center text-xs text-slate-200 mb-8 max-w-xs mx-auto">
            Input your credentials below to access your student panel and dynamic syllabuses.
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
              <h3 className="text-lg font-bold">Successfully Authorized</h3>
              <p className="text-xs text-slate-200">
                Welcome back! Loading your learning curriculum pathways...
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4" id="login-credentials-form">
              {errorMessage && (
                <div className="flex items-center gap-2 p-3 bg-red-500/15 border border-red-500/30 rounded-xl text-xs text-red-200 font-medium">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Email Address */}
              <div className="relative">
                <label className="block text-[10px] font-semibold text-slate-300 uppercase mb-1.5 tracking-wider">Registered Email</label>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="e.g. neha@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                    id="login-form-email"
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
                    placeholder="Input your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pl-4 pr-10 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-white focus:ring-1 focus:ring-white"
                    id="login-form-password"
                  />
                  <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                </div>
              </div>

              {/* Actions & Utilities */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-white/10 bg-white/5 text-blue-600 focus:ring-0 focus:ring-offset-0"
                  />
                  <span className="text-slate-200">Remember Me</span>
                </label>
                <a 
                  href="#" 
                  onClick={(e) => {
                    e.preventDefault();
                    alert("A password reset link has been dispatched to your active address.");
                  }}
                  className="hover:underline text-slate-200"
                >
                  Forgot?
                </a>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-white hover:bg-slate-50 text-slate-900 font-bold rounded-xl text-xs transition-colors shadow-lg cursor-pointer"
                id="login-form-submit-btn"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </button>

              {/* Redirect link */}
              <div className="text-center text-xs text-slate-300 pt-4">
                <span>New to EduLearn? </span>
                <button
                  type="button"
                  onClick={() => setView("signup")}
                  className="font-bold underline text-white hover:text-blue-200 cursor-pointer"
                >
                  Register
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
