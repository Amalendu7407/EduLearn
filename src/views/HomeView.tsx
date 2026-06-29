import React, { useState } from "react";
import { COURSES } from "../data/courses";
import { ArrowRight, Users, BookOpen, Award, CheckCircle, Quote, Sparkles, Send, ShieldCheck, Laptop } from "lucide-react";
import { motion } from "motion/react";

interface HomeViewProps {
  setView: (view: string) => void;
  setSelectedCourseId: (id: string) => void;
}

export default function HomeView({ setView, setSelectedCourseId }: HomeViewProps) {
  const [phone, setPhone] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Take first 3 popular courses to highlight on landing page
  const featuredCourses = COURSES.slice(0, 3);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setPhone("");
        setSubscribed(false);
      }, 3000);
    }
  };

  const handleCourseClick = (courseId: string) => {
    setSelectedCourseId(courseId);
    setView("courses");
  };

  return (
    <div id="home-view" className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-950 text-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4145193/pexels-photo-4145193.jpeg?auto=compress&cs=tinysrgb&w=1600')] bg-cover bg-center mix-blend-overlay opacity-25"></div>
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-blue-500 blur-3xl opacity-20"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-indigo-500 blur-3xl opacity-20"></div>

        <div className="relative mx-auto max-w-7xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 border border-blue-500/30 text-blue-400 mb-6">
              <Sparkles className="h-3 w-3 animate-spin" />
              Empowering the Next Generation of Tech Leaders
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 drop-shadow-sm leading-tight">
              Grow Your Technical Skills <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">With EduLearn</span>
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-300 mb-10 font-normal leading-relaxed">
              Explore professional modular courses, obtain certified technical degrees, and accelerate your engineering career with world-class mentors.
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <button
              onClick={() => setView("courses")}
              className="flex items-center gap-2 px-6 py-3.5 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer"
            >
              Explore All Courses
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={() => setView("about")}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl transition-all duration-200 backdrop-blur-sm cursor-pointer"
            >
              Meet Our Mentors
            </button>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 -mt-10 mb-16 z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex items-center gap-6"
          >
            <div className="p-4 rounded-xl bg-blue-50 text-blue-600">
              <Users className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900">500+</h3>
              <p className="text-sm font-medium text-gray-500">Expert Mentors</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex items-center gap-6"
          >
            <div className="p-4 rounded-xl bg-indigo-50 text-indigo-600">
              <BookOpen className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900">1200+</h3>
              <p className="text-sm font-medium text-gray-500">Active Students</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 flex items-center gap-6"
          >
            <div className="p-4 rounded-xl bg-cyan-50 text-cyan-600">
              <Award className="h-8 w-8" />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-gray-900">600+</h3>
              <p className="text-sm font-medium text-gray-500">Modular Courses</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Courses Carousel / Grid Section */}
      <section className="py-12 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Featured Programs</span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Our Popular Courses</h2>
          </div>
          <button 
            onClick={() => setView("courses")}
            className="flex items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors"
          >
            View all 9 academic programs
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredCourses.map((course) => (
            <motion.div
              key={course.id}
              whileHover={{ y: -8 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100 shrink-0">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-gray-800 shadow">
                  {course.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{course.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-grow">{course.shortDescription}</p>
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto">
                  <span className="text-xs font-medium text-gray-400">{course.enrollmentCount} enrolled</span>
                  <button
                    onClick={() => handleCourseClick(course.id)}
                    className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                  >
                    View Modules →
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-white py-20 border-y border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">The EduLearn Standard</span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Why Choose EduLearn?</h2>
            <p className="text-gray-500 text-sm mt-3">We have engineered our platform to support robust technical retention through verified features.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-blue-100 transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Qualified Teachers</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Direct tutoring from highly experienced software engineers, database analysts, and security threat experts worldwide.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-blue-100 transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Laptop className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Learn Anywhere, Anytime</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Seamless multi-device cloud accessibility from web browser portals, enabling synchronized progression.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-100 group hover:border-blue-100 transition-all duration-300">
              <div className="h-12 w-12 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Certified Courses</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Obtain physical, verifiable blockchain-anchored program certificates to prove technical mastery during interviews.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Block */}
      <section className="py-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Alumni Voice</span>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">What Our Students Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative">
            <Quote className="h-10 w-10 text-blue-100 absolute top-6 right-6" />
            <p className="text-gray-600 text-base italic leading-relaxed mb-6">
              “Learning online with EduLearn isn't just about reading textbooks or watching videos—it's highly interactive. The curriculum modules are structured beautifully, making complex topics easy to follow step-by-step.”
            </p>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=compress&cs=tinysrgb&w=150" alt="Amalendu" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Amalendu Chakraborty</h4>
                <p className="text-xs text-gray-400">Software Engineering Student</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm relative">
            <Quote className="h-10 w-10 text-blue-100 absolute top-6 right-6" />
            <p className="text-gray-600 text-base italic leading-relaxed mb-6">
              “The smart learning paths mapped out by the platform directed me to master CSS layouts and JS functions. Now, I have landed a professional developer position. I highly recommend EduLearn!”
            </p>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=compress&cs=tinysrgb&w=150" alt="Puja" className="w-full h-full object-cover" />
              </div>
              <div>
                <h4 className="font-bold text-gray-900 text-sm">Puja Sharma</h4>
                <p className="text-xs text-gray-400">Web Developer & Alumna</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Block */}
      <section className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-16 px-4">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight mb-2">Subscribe to Our Newsletter</h2>
          <p className="text-blue-100 text-sm max-w-md mx-auto mb-8">
            Get early updates on newly published course modules, expert webinars, and seasonal learning discounts.
          </p>

          <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row justify-center items-stretch gap-3 max-w-md mx-auto">
            <input
              type="tel"
              required
              placeholder="Enter your contact number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-white/10 text-white border border-white/20 rounded-xl px-4 py-3 placeholder-white/65 text-sm focus:outline-none focus:ring-2 focus:ring-white/50 flex-grow"
            />
            <button
              type="submit"
              className="bg-white text-blue-800 font-bold px-6 py-3 rounded-xl transition-all hover:bg-blue-50 cursor-pointer text-sm shrink-0 flex items-center justify-center gap-1.5"
            >
              <Send className="h-4 w-4 text-blue-800" />
              Subscribe
            </button>
          </form>

          {subscribed && (
            <motion.p 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-300 font-semibold mt-4 text-sm"
            >
              ✓ Thank you! You will receive updates directly.
            </motion.p>
          )}
        </div>
      </section>
    </div>
  );
}
