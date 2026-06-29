import React, { useState } from "react";
import { TRAINERS, SUCCESS_STORIES } from "../data/courses";
import { ChevronLeft, ChevronRight, Target, Eye, Quote, BookOpen, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const EXPERT_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=compress&cs=tinysrgb&w=800",
    name: "Priya Sharma",
    role: "Lead Full-Stack Mentor"
  },
  {
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=compress&cs=tinysrgb&w=800",
    name: "Rahul Kumar",
    role: "Principal Data Scientist"
  },
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=compress&cs=tinysrgb&w=800",
    name: "Ranajit Das",
    role: "Senior Graphic Designer"
  },
  {
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=compress&cs=tinysrgb&w=800",
    name: "Soumyajit Dutta",
    role: "Embedded Systems Architect"
  },
  {
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=compress&cs=tinysrgb&w=800",
    name: "Puja Dutta",
    role: "Cyber Security Threat Lead"
  }
];

const PROGRAMMING_IMAGES = [
  {
    url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=compress&cs=tinysrgb&w=800",
    title: "Software Architectures"
  },
  {
    url: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=compress&cs=tinysrgb&w=800",
    title: "Cyber Defensive Operations"
  },
  {
    url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=compress&cs=tinysrgb&w=800",
    title: "Machine Learning Distributions"
  },
  {
    url: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=compress&cs=tinysrgb&w=800",
    title: "Decentralized Protocols"
  }
];

export default function AboutView() {
  const [activeExpertIndex, setActiveExpertIndex] = useState(0);
  const [activeSuccessIndex, setActiveSuccessIndex] = useState(0);
  const [activeSubjectIndex, setActiveSubjectIndex] = useState(0);

  const prevExpert = () => {
    setActiveExpertIndex((prev) => (prev === 0 ? EXPERT_SLIDES.length - 1 : prev - 1));
  };

  const nextExpert = () => {
    setActiveExpertIndex((prev) => (prev === EXPERT_SLIDES.length - 1 ? 0 : prev + 1));
  };

  const prevSuccess = () => {
    setActiveSuccessIndex((prev) => (prev === 0 ? SUCCESS_STORIES.length - 1 : prev - 1));
  };

  const nextSuccess = () => {
    setActiveSuccessIndex((prev) => (prev === SUCCESS_STORIES.length - 1 ? 0 : prev + 1));
  };

  const prevSubject = () => {
    setActiveSubjectIndex((prev) => (prev === 0 ? PROGRAMMING_IMAGES.length - 1 : prev - 1));
  };

  const nextSubject = () => {
    setActiveSubjectIndex((prev) => (prev === PROGRAMMING_IMAGES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div id="about-view" className="bg-slate-50 min-h-screen">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white py-16 text-center">
        <div className="mx-auto max-w-7xl px-4">
          <h1 className="text-4xl font-extrabold tracking-tight">Meet Our Experts & Vision</h1>
          <p className="mt-3 text-blue-200 text-sm max-w-lg mx-auto">
            Discover the drive behind EdU.CoM, our core trainers, student transformations, and operational standards.
          </p>
        </div>
      </section>

      {/* Carousel 1: Meet Our Experts Slide */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">The Mentorship Circle</span>
          <h2 className="text-2xl font-extrabold text-gray-900 mt-1 mb-8">Meet Our Experts</h2>

          <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-xl h-96">
            <img
              src={EXPERT_SLIDES[activeExpertIndex].image}
              alt={EXPERT_SLIDES[activeExpertIndex].name}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent"></div>

            <div className="absolute bottom-8 left-8 right-8 text-left text-white z-10">
              <span className="inline-block px-2.5 py-1 text-xs font-semibold bg-blue-600 rounded-full mb-2">
                {EXPERT_SLIDES[activeExpertIndex].role}
              </span>
              <h3 className="text-2xl font-bold">{EXPERT_SLIDES[activeExpertIndex].name}</h3>
            </div>

            {/* Slider Controls */}
            <button
              onClick={prevExpert}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer"
              id="about-expert-prev"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={nextExpert}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer"
              id="about-expert-next"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-16 bg-slate-50 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-start">
              <div className="p-4 rounded-xl bg-blue-50 text-blue-600 shrink-0">
                <Target className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">EdU.CoM Mission</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  To make quality, industry-standard technical education universally accessible and affordable for everyone, empowering worldwide learners with real-world computer science skills to succeed in the digital economy.
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex gap-6 items-start">
              <div className="p-4 rounded-xl bg-indigo-50 text-indigo-600 shrink-0">
                <Eye className="h-8 w-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">EdU.CoM Vision</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  To establish a premier, global, interactive learning community where every student obtains deep confidence, structured programming foundations, and verifiable skills required for future careers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Our Expert Trainers Grid */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">The Faculty Team</span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Meet Our Expert Trainers</h2>
            <p className="text-gray-500 text-sm mt-3">Highly experienced mentors guiding you toward industrial excellence and project success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TRAINERS.map((trainer) => (
              <motion.div
                key={trainer.name}
                whileHover={{ y: -6 }}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center flex flex-col items-center h-full"
              >
                <div className="h-24 w-24 rounded-full overflow-hidden border-2 border-blue-600 p-1 mb-4">
                  <img src={trainer.image} alt={trainer.name} className="w-full h-full object-cover rounded-full" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{trainer.name}</h3>
                <span className="text-xs font-semibold text-blue-600 mb-4">{trainer.role}</span>
                <p className="text-gray-500 text-xs leading-relaxed flex-grow">{trainer.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Carousel 2: What are we teaching today? */}
      <section className="py-16 bg-slate-50 border-t border-gray-100">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">In Demand Curriculums</span>
          <h2 className="text-2xl font-extrabold text-gray-900 mt-1 mb-2">What are we teaching today?</h2>
          <p className="text-gray-500 text-sm mb-8">We focus on highly valuable programming architectures and platforms in today's software market.</p>

          <div className="relative rounded-2xl overflow-hidden bg-slate-900 shadow-lg h-80">
            <img
              src={PROGRAMMING_IMAGES[activeSubjectIndex].url}
              alt={PROGRAMMING_IMAGES[activeSubjectIndex].title}
              className="absolute inset-0 w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent"></div>

            <div className="absolute bottom-6 left-6 text-left text-white z-10">
              <span className="inline-flex items-center gap-1 text-xs text-blue-400 font-semibold mb-1">
                <BookOpen className="h-3.5 w-3.5" />
                Active Class Syllabus
              </span>
              <h3 className="text-xl font-bold">{PROGRAMMING_IMAGES[activeSubjectIndex].title}</h3>
            </div>

            <button
              onClick={prevSubject}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer"
              id="about-subject-prev"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextSubject}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full bg-black/40 hover:bg-black/60 text-white transition-colors cursor-pointer"
              id="about-subject-next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Carousel 3: Student Success Story Carousel */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Student Success Stories</span>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1 mb-2">Real Achievements from Our Learners</h2>
          <p className="text-gray-500 text-sm mb-12">See how our alumni transformed their technical skillsets and careers.</p>

          <div className="relative bg-slate-50 border border-slate-100 rounded-3xl p-8 md:p-12 shadow-sm">
            <Quote className="h-12 w-12 text-blue-100 mx-auto mb-6" />

            <div className="space-y-6">
              <div className="h-20 w-20 rounded-full overflow-hidden mx-auto border border-blue-500 p-1">
                <img
                  src={SUCCESS_STORIES[activeSuccessIndex].image}
                  alt={SUCCESS_STORIES[activeSuccessIndex].name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <div className="max-w-2xl mx-auto">
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  “{SUCCESS_STORIES[activeSuccessIndex].story}”
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 text-sm">{SUCCESS_STORIES[activeSuccessIndex].name}</h4>
                <p className="text-xs text-blue-600 font-medium mt-0.5">{SUCCESS_STORIES[activeSuccessIndex].role}</p>
              </div>
            </div>

            {/* Slider Buttons */}
            <button
              onClick={prevSuccess}
              className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 border border-gray-100 shadow-sm text-gray-700 transition-colors cursor-pointer"
              id="about-success-prev"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextSuccess}
              className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 border border-gray-100 shadow-sm text-gray-700 transition-colors cursor-pointer"
              id="about-success-next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
