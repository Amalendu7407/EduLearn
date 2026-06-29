import React, { useState } from "react";
import { MapPin, Phone, Mail, HelpCircle, CheckCircle, Send, Sparkles, AlertCircle } from "lucide-react";
import { motion } from "motion/react";

export default function ContactView() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [queryType, setQueryType] = useState("Query Type");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please input your student name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please input a valid email address.");
      return;
    }
    if (queryType === "Query Type") {
      setError("Please select a specific Query Type.");
      return;
    }
    if (!message.trim()) {
      setError("Please input your message details.");
      return;
    }

    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setQueryType("Query Type");
      setMessage("");
      setSubmitted(false);
    }, 4000);
  };

  return (
    <div id="contact-view" className="bg-slate-50 min-h-screen pb-16">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white py-16 text-center">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="text-4xl font-extrabold tracking-tight">Contact EduLearn</h1>
          <p className="mt-3 text-blue-200 text-sm max-w-lg mx-auto">
            Empowering Learning, One Message at a Time. Get prompt answers about admission, modular curriculum tracks, or support tickets.
          </p>
        </div>
      </section>

      {/* Main Form & Contact details container */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Contact Details Card */}
          <div className="md:col-span-5 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm space-y-8 h-full">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Get in Touch</span>
              <h2 className="text-2xl font-extrabold text-gray-900 mt-1">Reach Us</h2>
              <p className="text-gray-500 text-xs leading-relaxed mt-2">
                Have specific questions regarding our technical degree certifications, interactive portals, or course materials? Contact our support staff.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">EduLearn Campus</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    Salt Lake Sector V, Salt Lake, Kolkata, West Bengal, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Direct Support Hotline</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    +91 98765 43210
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="h-10 w-10 rounded-xl bg-cyan-50 text-cyan-600 flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Electronic Mailbox</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                    support@edulearn.com
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex gap-3 items-center">
              <HelpCircle className="h-5 w-5 text-indigo-500 shrink-0 animate-bounce" />
              <p className="text-[11px] text-gray-400 leading-relaxed">
                Admissions queries are usually resolved in under 2 hours during normal business operations (9 AM - 6 PM IST).
              </p>
            </div>
          </div>

          {/* Send message form card */}
          <div className="md:col-span-7 bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h3>

            {submitted ? (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-green-50 border border-green-100 rounded-2xl p-8 text-center space-y-4"
              >
                <div className="h-12 w-12 rounded-full bg-green-500 text-white flex items-center justify-center mx-auto">
                  <CheckCircle className="h-6 w-6" />
                </div>
                <h4 className="text-lg font-bold text-green-900">Query Received Successfully</h4>
                <p className="text-xs text-green-700 leading-relaxed max-w-sm mx-auto">
                  Thank you for contacting EduLearn support. We have parsed your ticket and assigned a technical coordinator to review your query. Check your inbox for a verification email.
                </p>
                <span className="inline-block text-[10px] text-green-500 font-medium animate-pulse">
                  System resetting form fields...
                </span>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" id="contact-query-form">
                {error && (
                  <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 font-medium">
                    <AlertCircle className="h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Student Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Amalendu Chakraborty"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                      id="contact-form-name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. name@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                      id="contact-form-email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Query Classification</label>
                  <select
                    value={queryType}
                    onChange={(e) => setQueryType(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                    id="contact-form-querytype"
                  >
                    <option disabled value="Query Type">Select Query Classification</option>
                    <option value="Course Information">Course Curriculum & Details</option>
                    <option value="Admission">Admissions & Payment Queries</option>
                    <option value="Technical Support">Technical Portal Issues</option>
                    <option value="General Inquiry">General Enterprise Inquiries</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-500 mb-1.5 uppercase">Detailed Message</label>
                  <textarea
                    rows={4}
                    placeholder="Describe your technical support query or question in detail..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-slate-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:bg-white"
                    id="contact-form-message"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-600/15 cursor-pointer transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Submit Query Ticket
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Embedded Maps component */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden p-3 shadow-sm">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7295.202768417354!2d87.50292004049345!3d23.903749722895004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f7584f32a3d67f%3A0xcd28d2f544c1128d!2sKalipur%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1766511312635!5m2!1sen!2sin"
            width="100%"
            height="400"
            style={{ border: 0, borderRadius: "1.25rem" }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="EduLearn Office Location Map"
            id="office-location-map-frame"
          />
        </div>
      </section>
    </div>
  );
}
