import React, { useState, useEffect } from "react";
import { COURSES } from "../data/courses";
import { Course, CourseModule } from "../types";
import { Search, Filter, BookOpen, User, BookCheck, Sparkles, X, ChevronRight, GraduationCap } from "lucide-react";
import { motion } from "motion/react";

interface CoursesViewProps {
  setView: (view: string) => void;
  selectedCourseId: string | null;
  setSelectedCourseId: (id: string | null) => void;
}

export default function CoursesView({ setView, selectedCourseId, setSelectedCourseId }: CoursesViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [modalCourse, setModalCourse] = useState<Course | null>(null);

  // Extract all categories
  const categories = ["All", ...Array.from(new Set(COURSES.map((c) => c.category)))];

  // If a course was selected from home page, trigger its modal immediately
  useEffect(() => {
    if (selectedCourseId) {
      const course = COURSES.find((c) => c.id === selectedCourseId);
      if (course) {
        setModalCourse(course);
      }
      // Reset selected course ID in state after reading so we don't force open it continuously
      setSelectedCourseId(null);
    }
  }, [selectedCourseId, setSelectedCourseId]);

  // Filter courses based on search & category
  const filteredCourses = COURSES.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleOpenModules = (course: Course) => {
    setModalCourse(course);
  };

  const handleEnrollClick = (courseTitle: string) => {
    // Save selected course to local storage or state to pre-fill the enrollment dropdown
    localStorage.setItem("preselected_enrollment_course", courseTitle);
    setModalCourse(null);
    setView("enroll");
  };

  return (
    <div id="courses-view" className="bg-slate-50 min-h-screen pb-16">
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white py-16 text-center">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="text-4xl font-extrabold tracking-tight">Explore Our Academic Programs</h1>
          <p className="mt-3 text-blue-200 text-sm max-w-xl mx-auto">
            High-caliber syllabus tracks designed to bridge theoretical software foundations and actual engineering performance.
          </p>
        </div>
      </section>

      {/* Hero Banner Team Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12">
        <div className="bg-white border border-gray-100 rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=compress&cs=tinysrgb&w=800" 
              alt="EduLearn Team" 
              className="w-full h-64 object-cover rounded-2xl shadow-inner"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full md:w-1/2 space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Dynamic Classrooms</span>
            <h2 className="text-2xl font-extrabold text-gray-900">Our Guided EduLearn Team</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              We operate as a unified mentorship team. We understand that academic goals are achieved sooner when developers receive fast feedback on coding challenges, interactive project code reviews, and structured curriculum blocks.
            </p>
            <button 
              onClick={() => setView("about")}
              className="px-5 py-2.5 bg-blue-600 text-white font-semibold text-sm rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-600/10 cursor-pointer"
            >
              Meet Our Mentors
            </button>
          </div>
        </div>
      </section>

      {/* Course Catalog Search & Filters */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16">
        <div className="flex flex-col md:flex-row gap-6 justify-between items-stretch md:items-center bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
          {/* Search Input */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search courses or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              id="courses-search-input"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 items-center">
            <Filter className="h-4 w-4 text-gray-400 mr-2 hidden sm:block" />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 ${
                  selectedCategory === cat
                    ? "bg-blue-600 text-white shadow-sm shadow-blue-600/10"
                    : "bg-slate-100 text-gray-600 hover:bg-slate-200"
                }`}
                id={`courses-category-pill-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Courses Cards Grid */}
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCourses.map((course) => (
              <motion.div
                key={course.id}
                layout
                className="bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full overflow-hidden"
              >
                {/* Course Header/Image */}
                <div className="relative h-48 overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-4 left-4 inline-flex px-2.5 py-1 rounded-full text-xs font-semibold bg-white/95 text-gray-800 shadow">
                    {course.category}
                  </span>
                </div>

                {/* Course Main Body */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 leading-snug">{course.title}</h3>
                  <p className="text-gray-500 text-xs leading-relaxed mb-6 flex-grow">{course.shortDescription}</p>

                  {/* Syllabus / Action footer */}
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2 mb-4 text-xs font-medium text-gray-500">
                      <BookOpen className="h-4 w-4 text-blue-500" />
                      <span>{course.modules.length} Detailed Syllabus Modules</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleOpenModules(course)}
                        className="flex-1 text-center py-2 px-3 border border-gray-200 rounded-xl text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-colors cursor-pointer"
                        id={`btn-modules-${course.id}`}
                      >
                        Read Syllabus
                      </button>
                      <button
                        onClick={() => handleEnrollClick(course.title)}
                        className="flex-1 text-center py-2 px-3 bg-blue-600 rounded-xl text-xs font-bold text-white hover:bg-blue-700 transition-colors cursor-pointer"
                        id={`btn-enroll-${course.id}`}
                      >
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white border border-gray-100 rounded-2xl">
            <GraduationCap className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900 mb-1">No Academic Programs Found</h3>
            <p className="text-gray-500 text-xs max-w-sm mx-auto">We couldn't find any courses matching your search keyword or selected category filter.</p>
          </div>
        )}
      </section>

      {/* Course Detailed Modules Modal */}
      {modalCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-fadeIn" id="course-details-modal">
          <div className="bg-white rounded-3xl shadow-xl w-full max-w-2xl overflow-hidden border border-gray-100 animate-slideUp">
            {/* Modal Header */}
            <div className="relative bg-gradient-to-r from-blue-900 to-indigo-950 p-6 text-white">
              <button
                onClick={() => setModalCourse(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
                id="modal-close-btn"
              >
                <X className="h-5 w-5" />
              </button>
              <span className="inline-flex items-center gap-1 text-xs text-blue-300 font-semibold mb-2">
                <Sparkles className="h-3 w-3" />
                Verified Syllabus Modules
              </span>
              <h2 className="text-2xl font-bold tracking-tight">{modalCourse.title}</h2>
              <p className="text-xs text-blue-100 mt-2 leading-relaxed max-w-xl">{modalCourse.description}</p>
            </div>

            {/* Modal Body (Modules List) */}
            <div className="p-6 overflow-y-auto max-h-[50vh] space-y-4">
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">Course Module Outline:</h4>
              {modalCourse.modules.map((mod) => (
                <div key={mod.number} className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex gap-4 items-start">
                  <div className="h-8 w-8 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-sm shadow-blue-600/10">
                    M{mod.number}
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-sm">{mod.title}</h5>
                    <p className="text-gray-500 text-xs mt-1 leading-relaxed">{mod.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="p-6 bg-slate-50 border-t border-gray-100 flex items-center justify-between gap-4">
              <span className="text-xs text-gray-400">Led by Instructor: <strong className="text-gray-700">{modalCourse.trainerName}</strong></span>
              <div className="flex gap-2">
                <button
                  onClick={() => setModalCourse(null)}
                  className="px-4 py-2 border border-gray-200 rounded-xl text-xs font-semibold text-gray-600 hover:bg-white cursor-pointer"
                >
                  Close
                </button>
                <button
                  onClick={() => handleEnrollClick(modalCourse.title)}
                  className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-md shadow-blue-600/10 cursor-pointer"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
