import React, { useState } from "react";
import { GraduationCap, Menu, X, LogIn, UserPlus } from "lucide-react";

interface NavbarProps {
  currentView: string;
  setView: (view: string) => void;
}

export default function Navbar({ currentView, setView }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "courses", label: "Courses" },
    { id: "blog", label: "Blog" },
    { id: "contact", label: "Contact" }
  ];

  const handleNavClick = (viewId: string) => {
    setView(viewId);
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick("home")}
            className="flex cursor-pointer items-center gap-2 text-primary font-bold text-2xl tracking-tight text-blue-600 transition-transform duration-300 hover:scale-105"
            id="navbar-brand"
          >
            <GraduationCap className="h-7 w-7 text-blue-600 animate-pulse" />
            <span>EdU.CoM</span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`relative py-2 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      currentView === item.id 
                        ? "text-blue-600 font-semibold" 
                        : "text-gray-600 hover:text-blue-600"
                    }`}
                    id={`nav-item-${item.id}`}
                  >
                    {item.label}
                    {currentView === item.id && (
                      <span className="absolute bottom-0 left-0 h-0.5 w-full bg-blue-600 rounded-full" />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* Auth Buttons */}
            <div className="flex items-center gap-3 border-l border-gray-200 pl-6">
              <button
                onClick={() => handleNavClick("login")}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium border border-gray-200 rounded-lg transition-all duration-200 hover:bg-gray-50 hover:border-gray-300 ${
                  currentView === "login" ? "bg-gray-100 border-blue-600 text-blue-600" : "text-gray-700"
                }`}
                id="navbar-login-btn"
              >
                <LogIn className="h-4 w-4" />
                Login
              </button>
              <button
                onClick={() => handleNavClick("signup")}
                className={`flex items-center gap-1.5 px-4 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-lg shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow ${
                  currentView === "signup" ? "ring-2 ring-blue-500 ring-offset-2" : ""
                }`}
                id="navbar-signup-btn"
              >
                <UserPlus className="h-4 w-4" />
                Sign Up
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-800 focus:outline-none"
              aria-expanded={isOpen}
              id="navbar-hamburger-btn"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 py-3 px-4 shadow-inner">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors ${
                  currentView === item.id
                    ? "bg-blue-50 text-blue-600 font-semibold"
                    : "text-gray-600 hover:bg-gray-50 hover:text-blue-600"
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 pb-2 border-t border-gray-100 flex flex-col gap-2">
              <button
                onClick={() => handleNavClick("login")}
                className="flex items-center justify-center gap-1.5 w-full py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                <LogIn className="h-4 w-4" />
                Login
              </button>
              <button
                onClick={() => handleNavClick("signup")}
                className="flex items-center justify-center gap-1.5 w-full py-2 bg-blue-600 text-white rounded-lg text-sm font-medium shadow hover:bg-blue-700"
              >
                <UserPlus className="h-4 w-4" />
                Sign Up
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
