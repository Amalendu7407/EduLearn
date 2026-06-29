import React, { useState } from "react";
import { GraduationCap, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, Send } from "lucide-react";

interface FooterProps {
  setView: (view: string) => void;
}

export default function Footer({ setView }: FooterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail("");
        setSubscribed(false);
      }, 3000);
    }
  };

  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8 border-t border-gray-900" id="app-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand/About */}
          <div className="md:col-span-4 space-y-4">
            <div 
              onClick={() => setView("home")}
              className="flex cursor-pointer items-center gap-2 text-white font-bold text-2xl tracking-tight hover:opacity-90"
            >
              <GraduationCap className="h-7 w-7 text-blue-500" />
              <span>EdU.CoM</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              EdU.CoM is a leading global education hub providing high-quality digital learning pathways, professional technical certifications, and expert-led training resources to help you excel in the technology sector.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="h-9 w-9 flex items-center justify-center rounded-lg bg-gray-900 text-gray-400 transition-colors duration-200 hover:bg-blue-600 hover:text-white" aria-label="Facebook">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 flex items-center justify-center rounded-lg bg-gray-900 text-gray-400 transition-colors duration-200 hover:bg-pink-600 hover:text-white" aria-label="Instagram">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 flex items-center justify-center rounded-lg bg-gray-900 text-gray-400 transition-colors duration-200 hover:bg-sky-500 hover:text-white" aria-label="Twitter">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-9 w-9 flex items-center justify-center rounded-lg bg-gray-900 text-gray-400 transition-colors duration-200 hover:bg-blue-700 hover:text-white" aria-label="LinkedIn">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white font-semibold text-base tracking-wider uppercase">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => setView("home")} className="hover:text-blue-400 transition-colors cursor-pointer text-left">Home</button>
              </li>
              <li>
                <button onClick={() => setView("about")} className="hover:text-blue-400 transition-colors cursor-pointer text-left">About Us</button>
              </li>
              <li>
                <button onClick={() => setView("courses")} className="hover:text-blue-400 transition-colors cursor-pointer text-left">Academic Courses</button>
              </li>
              <li>
                <button onClick={() => setView("blog")} className="hover:text-blue-400 transition-colors cursor-pointer text-left">Insightful Blog</button>
              </li>
              <li>
                <button onClick={() => setView("contact")} className="hover:text-blue-400 transition-colors cursor-pointer text-left">Contact Help</button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-semibold text-base tracking-wider uppercase">Contact Us</h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <span className="text-gray-400">EduLearn Innovation Campus, Salt Lake Sector V, Kolkata, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-blue-500 shrink-0" />
                <span className="text-gray-400">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <span className="text-gray-400">support@edu.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter subscription */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white font-semibold text-base tracking-wider uppercase">Newsletter</h4>
            <p className="text-gray-400 text-sm">
              Get weekly technical resources, course launches, and discount alerts direct to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-gray-900 border border-gray-800 rounded-lg py-2 pl-3 pr-10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
                <button 
                  type="submit" 
                  className="absolute right-1.5 top-1.5 h-7 w-7 flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-green-400 animate-fadeIn font-medium">
                  ✓ Successfully subscribed! Check your inbox.
                </p>
              )}
            </form>
          </div>
        </div>

        <hr className="border-gray-900 my-8" />

        {/* Bottom footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <div>
            &copy; {new Date().getFullYear()} EdU.CoM — All Rights Reserved. Designed for modern tech education.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
