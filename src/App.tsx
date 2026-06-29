import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomeView from "./views/HomeView";
import AboutView from "./views/AboutView";
import CoursesView from "./views/CoursesView";
import BlogView from "./views/BlogView";
import ContactView from "./views/ContactView";
import EnrollView from "./views/EnrollView";
import LoginView from "./views/LoginView";
import SignupView from "./views/SignupView";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [view, setView] = useState("home");
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Scroll event listener for Back to Top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 250) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Keep window scrolled to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [view]);

  // Determine current view component
  const renderActiveView = () => {
    switch (view) {
      case "home":
        return <HomeView setView={setView} setSelectedCourseId={setSelectedCourseId} />;
      case "about":
        return <AboutView />;
      case "courses":
        return (
          <CoursesView
            setView={setView}
            selectedCourseId={selectedCourseId}
            setSelectedCourseId={setSelectedCourseId}
          />
        );
      case "blog":
        return <BlogView />;
      case "contact":
        return <ContactView />;
      case "enroll":
        return <EnrollView />;
      case "login":
        return <LoginView setView={setView} />;
      case "signup":
        return <SignupView setView={setView} />;
      default:
        return <HomeView setView={setView} setSelectedCourseId={setSelectedCourseId} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen text-gray-800 antialiased font-sans bg-slate-50">
      {/* Universal Sticky Header */}
      <Navbar currentView={view} setView={setView} />

      {/* Main Content Area with elegant animations */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {renderActiveView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Universal Polished Footer */}
      <Footer setView={setView} />

      {/* Back to Top floating button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={handleBackToTop}
            className="fixed bottom-8 right-8 z-50 p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-600/20 transition-all duration-200 transform hover:-translate-y-1 cursor-pointer focus:outline-none"
            aria-label="Back to Top"
            id="back-to-top-floating-btn"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
