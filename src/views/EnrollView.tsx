import React, { useState, useEffect } from "react";
import { COURSES } from "../data/courses";
import { CheckCircle2, AlertTriangle, FileText, ChevronRight, UserCheck, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

export default function EnrollView() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [message, setMessage] = useState("");

  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Check if a course was preselected from the Courses catalog page
  useEffect(() => {
    const preselected = localStorage.getItem("preselected_enrollment_course");
    if (preselected) {
      setSelectedCourse(preselected);
      // Remove it so it doesn't persist across future navigation to the blank enroll form
      localStorage.removeItem("preselected_enrollment_course");
    }
  }, []);

  const handleEnrollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!fullName.trim()) {
      setErrorMessage("Please input your full legal student name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMessage("Please input a valid contact email address.");
      return;
    }
    if (!phone.trim()) {
      setErrorMessage("Please input a valid phone number.");
      return;
    }
    if (!selectedCourse) {
      setErrorMessage("Please select an academic course from the dropdown.");
      return;
    }

    setSubmitted(true);
    // Standard cleanup
    setTimeout(() => {
      setFullName("");
      setEmail("");
      setPhone("");
      setSelectedCourse("");
      setMessage("");
      setSubmitted(false);
    }, 5000);
  };

  return (
    <div id="enroll-view" className="bg-slate-50 min-h-screen py-16">
      <div className="mx-auto max-w-lg px-4 sm:px-6">
        <div className="bg-white rounded-3xl border border-gray-100 shadow-lg p-8 space-y-6 relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 to-indigo-600"></div>

          <div className="text-center">
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Course Enrollment</h1>
            <p className="text-xs text-gray-400 mt-1.5 max-w-sm mx-auto">
              Secure your educational position today. Fill in the verified parameters to launch your technical syllabus.
            </p>
          </div>

          {submitted ? (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="h-14 w-14 rounded-full bg-green-500 text-white flex items-center justify-center mx-auto shadow-md shadow-green-500/20">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-bold text-green-900">Application Registered</h3>
              <p className="text-xs text-green-700 leading-relaxed max-w-sm mx-auto">
                Congratulations! Your student application files for <strong className="text-green-900">"{selectedCourse}"</strong> have been submitted to our registry. An academic advisor will reach out shortly on your registered number <strong className="text-green-900">{phone}</strong>.
              </p>
              <span className="block text-[10px] text-green-500 font-medium animate-pulse">
                Auto-navigating back in 5 seconds...
              </span>
            </motion.div>
          ) : (
            <form onSubmit={handleEnrollSubmit} className="space-y-4" id="enrollment-application-form">
              {errorMessage && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium">
                  <AlertTriangle className="h-4 w-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Legal Name */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Full Student Name</label>
                <input
                  type="text"
                  placeholder="e.g. Neha Singh"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                  id="enroll-form-fullname"
                />
              </div>

              {/* Email Address */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Email Address</label>
                <input
                  type="email"
                  placeholder="e.g. student@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                  id="enroll-form-email"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Phone Number</label>
                <input
                  type="tel"
                  placeholder="e.g. +91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                  id="enroll-form-phone"
                />
              </div>

              {/* Selected Course Selector */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Selected Syllabus Program</label>
                <select
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                  id="enroll-form-courseselect"
                >
                  <option value="">Select Academic Syllabus Course</option>
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.title}>
                      {course.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Extra Message */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Message / Queries (Optional)</label>
                <textarea
                  rows={3}
                  placeholder="Any specific enrollment questions or scheduling needs..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                  id="enroll-form-message"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-600/15 cursor-pointer transition-colors"
                id="enroll-form-submit-btn"
              >
                <UserCheck className="h-4 w-4" />
                Complete Enrollment Form
              </button>
            </form>
          )}

          {/* Form Security Badging */}
          <div className="flex justify-center items-center gap-4 text-[10px] text-gray-400 border-t border-gray-100 pt-6">
            <div className="flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />
              <span>Verifiable SSL Secure Session</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1">
              <FileText className="h-3.5 w-3.5 text-blue-500" />
              <span>EduLearn Accredited Program</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
