import React, { useState } from "react";
import { BLOGS, PARALLAX_PATHS } from "../data/blogs";
import { BlogPost } from "../types";
import { ArrowLeft, User, Calendar, BookOpen, Clock, Globe2, Heart, Share2, Compass, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

export default function BlogView() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});

  const handleLike = (postId: string) => {
    if (hasLiked[postId]) {
      setLikes((prev) => ({ ...prev, [postId]: (prev[postId] || 0) - 1 }));
      setHasLiked((prev) => ({ ...prev, [postId]: false }));
    } else {
      setLikes((prev) => ({ ...prev, [postId]: (prev[postId] || 0) + 1 }));
      setHasLiked((prev) => ({ ...prev, [postId]: true }));
    }
  };

  if (selectedPost) {
    return (
      <div id="blog-detail-view" className="bg-slate-50 min-h-screen py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-gray-100 shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors mb-8 cursor-pointer"
            id="blog-back-btn"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blogs
          </button>

          {/* Core Blog Panel */}
          <article className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Blog Cover */}
            <div className="h-80 md:h-[400px] w-full relative">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-6 left-6 inline-flex px-3 py-1 rounded-full text-xs font-semibold bg-blue-600 text-white shadow">
                {selectedPost.category}
              </span>
            </div>

            {/* Post Metadata & Info */}
            <div className="p-8 md:p-12 space-y-6">
              <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-gray-400 border-b border-gray-100 pb-6">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-blue-500" />
                  <span>By {selectedPost.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-500" />
                  <span>{selectedPost.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span>5 min read</span>
                </div>
              </div>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                {selectedPost.title}
              </h1>

              {/* Body Content Paragraphs */}
              <div className="space-y-4 text-sm text-gray-600 leading-relaxed text-justify">
                {selectedPost.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {/* Like / Share actions */}
              <div className="flex items-center justify-between border-t border-gray-100 pt-6 mt-8">
                <button
                  onClick={() => handleLike(selectedPost.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    hasLiked[selectedPost.id]
                      ? "bg-red-50 text-red-600"
                      : "bg-slate-100 text-gray-600 hover:bg-slate-200"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${hasLiked[selectedPost.id] ? "fill-red-600" : ""}`} />
                  <span>Like {likes[selectedPost.id] || 0}</span>
                </button>

                <button
                  onClick={() => alert("Link copied to clipboard!")}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-semibold text-gray-600 transition-all cursor-pointer"
                >
                  <Share2 className="h-4 w-4" />
                  Share Post
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    );
  }

  return (
    <div id="blog-view" className="bg-slate-50 min-h-screen">
      {/* Blog Hero Section */}
      <section className="relative h-96 overflow-hidden bg-slate-900 flex items-center justify-center text-center text-white">
        <img
          src="https://images.pexels.com/photos/4145153/pexels-photo-4145153.jpeg"
          className="absolute inset-0 w-full h-full object-cover opacity-35 filter blur-xs"
          alt="EduLearn Blog Cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-black/80"></div>
        <div className="relative z-10 space-y-4 px-4">
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-none"
          >
            Welcome to EduLearn Blogs
          </motion.h1>
          <p className="text-gray-300 text-sm max-w-md mx-auto">
            Insights on modern programming frameworks, career progression guidelines, and productivity strategies.
          </p>
        </div>
      </section>

      {/* Latest Education Posts Grids */}
      <section className="py-16 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-sans">Our Publications</span>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Latest Education Posts</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOGS.map((blog) => (
            <motion.div
              key={blog.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full"
            >
              <div className="h-48 bg-slate-100 shrink-0 relative">
                <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 bg-blue-600 text-white font-semibold text-[10px] uppercase px-2.5 py-1 rounded-full shadow">
                  {blog.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow space-y-3">
                <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">{blog.date}</span>
                <h3 className="text-base font-bold text-gray-900 leading-snug line-clamp-2">{blog.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed flex-grow line-clamp-3">{blog.excerpt}</p>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center mt-auto">
                  <span className="text-[11px] text-gray-400 font-medium">By {blog.author}</span>
                  <button
                    onClick={() => setSelectedPost(blog)}
                    className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                    id={`blog-read-more-${blog.id}`}
                  >
                    Read More+
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Parallax Education Path Blocks */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600 flex items-center justify-center gap-1">
              <Compass className="h-4 w-4 animate-spin-slow" />
              Syllabus Guides
            </span>
            <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mt-1">Discover Edu Learning Paths</h2>
          </div>

          <div className="space-y-12">
            {PARALLAX_PATHS.map((path, idx) => (
              <div
                key={idx}
                className="relative rounded-3xl overflow-hidden h-72 md:h-80 shadow-md group flex items-center bg-slate-900"
              >
                {/* Simulated Parallax Background Image */}
                <div className="absolute inset-0 overflow-hidden">
                  <img
                    src={path.image}
                    alt={path.title}
                    className="w-full h-full object-cover opacity-50 transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-transparent"></div>

                {/* Content glass banner */}
                <div className="relative z-10 px-8 md:px-16 max-w-xl space-y-3">
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-tight">
                    {path.title}
                  </h3>
                  <p className="text-gray-300 text-xs md:text-sm leading-relaxed">
                    {path.description}
                  </p>
                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 hover:text-blue-300 cursor-pointer">
                      Explore Curriculum
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote card */}
      <section className="py-12 mx-auto max-w-4xl px-4">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 rounded-3xl p-8 text-center space-y-3">
          <h3 className="text-xl font-bold text-gray-900">Learn Today. Build Tomorrow.</h3>
          <p className="text-gray-500 text-xs leading-relaxed max-w-lg mx-auto">
            Get practical knowledge on algorithmic structures, secure deployments, database optimizations, and mobile layouts. Start building professional programs.
          </p>
        </div>
      </section>
    </div>
  );
}
