import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { coursesData } from "../data/courses";
import { ArrowRight, CheckCircle2, Star, BookOpen } from "lucide-react";
import BookLogo from "../components/BookLogo";
import AppleLogo from "../components/AppleLogo";
import HeroSection from "../components/HeroSection";

export const metadata: Metadata = {
  title: "RajnishDocs - Docs You'll Actually Enjoy Reading 🚀 ",
  description: "Learn coding so simply, even a 6th grader gets it! Mac-friendly programming guides written for complete beginners by Rajnish Kumar.",
};

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "RajnishDocs",
    "url": "https://rajnish-docs.vercel.app",
    "description": "Learn coding so simply, even a 6th grader gets it! Mac-friendly programming guides written for complete beginners by Rajnish Kumar.",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://rajnish-docs.vercel.app/learn/html-basics/what-is-html?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const courseJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": coursesData.map((course, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Course",
        "name": course.name,
        "description": course.shortDesc,
        "provider": {
          "@type": "Organization",
          "name": "RajnishDocs",
          "sameAs": "https://rajnish-docs.vercel.app"
        }
      }
    }))
  };

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Structured SEO Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseJsonLd) }}
      />
      {/* Animated Hero Background & Decorative Glows */}
      <div className="absolute inset-0 animated-hero-bg opacity-85 dark:opacity-30 -z-10 transition-opacity duration-300" />
      <div className="absolute top-[10%] left-[5%] w-[35vw] h-[35vw] rounded-full bg-violet-300/35 dark:bg-violet-600/10 blur-[130px] -z-10 pointer-events-none" />
      <div className="absolute top-[15%] right-[5%] w-[30vw] h-[30vw] rounded-full bg-cyan-200/40 dark:bg-cyan-600/10 blur-[120px] -z-10 pointer-events-none" />

      {/* Hero Section */}
      <HeroSection />

      {/* Stats Bar */}
      <section className="border-y border-slate-200/10 bg-slate-200/5 dark:bg-slate-950/20 py-6 text-center backdrop-blur-sm">
        <div className="max-w-[1400px] mx-auto px-4 flex flex-wrap justify-center items-center gap-x-12 gap-y-4 text-slate-600 dark:text-slate-300 font-heading text-sm md:text-base font-semibold tracking-wide uppercase">
          <span className="flex items-center gap-2">
            <span className="text-violet-500 text-xl font-bold">{coursesData.length}</span> Courses
          </span>
          <span className="text-slate-400">•</span>
          <span className="flex items-center gap-2">
            <span className="text-cyan-500 text-xl font-bold">{coursesData.reduce((sum, c) => sum + c.lessons.length, 0)}</span> Lessons
          </span>
          <span className="text-slate-400">•</span>
          <span className="flex items-center gap-2 text-emerald-500">
            <Star className="w-5 h-5 fill-current" /> 100% Free
          </span>
          <span className="text-slate-400">•</span>
          <span className="flex items-center gap-1.5 text-slate-800 dark:text-slate-200">
            <AppleLogo className="w-5 h-5 text-slate-700 dark:text-slate-300" /> Mac Friendly
          </span>
        </div>
      </section>

      {/* Course Cards Grid */}
      <section id="courses-grid" className="px-4 py-16 md:py-24 max-w-[1400px] mx-auto below-the-fold">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Choose Your First Quest
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base px-4">
            Start from absolute zero. Click a course and build your skills block-by-block.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coursesData.map((course) => {
            const firstLessonId = course.lessons[0]?.id || "intro";
            return (
              <div
                key={course.id}
                className="p-[1.5px] rounded-2xl bg-gradient-to-br from-violet-600/30 via-cyan-500/30 to-emerald-500/20 hover:from-violet-600 hover:via-cyan-400 hover:to-emerald-500 hover:shadow-[0_12px_40px_rgba(124,58,237,0.18)] dark:hover:shadow-[0_0_30px_rgba(124,58,237,0.25)] hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-full h-full rounded-[15px] bg-white/95 dark:bg-[#0a0a1a]/95 backdrop-blur-lg p-8 flex flex-col justify-between min-h-[300px]">
                  <div>
                    {/* Large Icon with gradient */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-600/20 to-cyan-500/20 border border-violet-500/20 flex items-center justify-center text-3xl shadow-inner mb-6 select-none">
                      {course.emoji}
                    </div>

                    {/* Course name & diff badge */}
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                        {course.difficulty}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> {course.lessonCount} Lessons
                      </span>
                    </div>

                    <h3 className="font-heading text-xl md:text-2xl font-bold text-slate-900 dark:text-white mb-3">
                      {course.name}
                    </h3>

                    <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed mb-6">
                      {course.shortDesc}
                    </p>
                  </div>

                  <Link
                    href={`/learn/${course.id}/${firstLessonId}`}
                    className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-violet-600/10 hover:bg-violet-600 text-violet-750 dark:text-violet-300 hover:text-white font-heading font-bold text-sm hover:scale-[1.02] active:scale-95 transition-all group/btn border border-violet-500/20 hover:border-transparent min-h-[44px] focus-visible:ring-2 focus-visible:ring-violet-500 focus:outline-none"
                    aria-label={`Start course: ${course.name}`}
                  >
                    Start Course
                    <ArrowRight className="w-4 h-4 ml-2 transition-transform transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why RajnishDocs Section */}
      <section className="border-t border-slate-200/10 px-4 py-16 md:py-24 max-w-[1400px] mx-auto below-the-fold">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Why RajnishDocs? 🤔
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base px-4">
            We tossed the textbook in the bin. Here is what we offer instead:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Mac First */}
          <div className="p-8 rounded-2xl glass-panel border border-slate-200/80 dark:border-white/5 hover:border-violet-500/25 transition-all flex flex-col items-center text-center space-y-4 group shadow-sm hover:shadow-md">
            <div className="p-4 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 group-hover:scale-110 transition-transform select-none">
              <AppleLogo className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Mac-First Commands
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
              Every package installation, Terminal command, and shortcuts instruction is built and tested strictly for <strong className="font-bold text-slate-900 dark:text-white">macOS</strong>. No confusing Windows setup instructions here.
            </p>
          </div>

          {/* Beginner First */}
          <div className="p-8 rounded-2xl glass-panel border border-slate-200/80 dark:border-white/5 hover:border-cyan-500/25 transition-all flex flex-col items-center text-center space-y-4 group shadow-sm hover:shadow-md">
            <div className="p-4 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform select-none">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Beginner-First Language
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
              Written like a friendly classmate explaining it to you over lunch. Simple terms, real analogies, zero academic jargon, and plenty of emojis.
            </p>
          </div>

          {/* Complete */}
          <div className="p-8 rounded-2xl glass-panel border border-slate-200/80 dark:border-white/5 hover:border-emerald-500/25 transition-all flex flex-col items-center text-center space-y-4 group shadow-sm hover:shadow-md">
            <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform select-none">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
              Everything in One Place
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
              From coding basics (HTML, Python, C++) to backend frameworks (Django, SQL) and deployments (DevOps). One website. Absolutely free.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200/10 py-12 px-4 text-center text-sm text-slate-500 dark:text-slate-400 below-the-fold">
        <div className="flex items-center justify-center gap-2 mb-2 group select-none">
          <BookLogo className="w-6 h-6" />
          <span className="font-heading font-bold text-slate-700 dark:text-slate-300">
            RajnishDocs
          </span>
        </div>
        <p>
          Created by <span className="text-violet-500 dark:text-violet-400 font-semibold">Rajnish Kumar</span>. Designed for coding beginners on Mac.
        </p>
        
        {/* Social Links in Footer */}
        <div className="flex items-center justify-center gap-5 my-4 text-slate-400 dark:text-slate-500">
          <a
            href="https://github.com/iamsunny016"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-violet-500 dark:hover:text-cyan-400 hover:scale-110 active:scale-95 transition-all p-1"
            aria-label="GitHub Profile"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a
            href="https://www.linkedin.com/in/rajnish-kumar-763655248?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-violet-500 dark:hover:text-cyan-400 hover:scale-110 active:scale-95 transition-all p-1"
            aria-label="LinkedIn Profile"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
          <a
            href="https://instagram.com/sunnyy_singh_1"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-violet-500 dark:hover:text-cyan-400 hover:scale-110 active:scale-95 transition-all p-1"
            aria-label="Instagram Profile"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        </div>
        <p className="text-[11px] text-slate-600 dark:text-slate-500 mt-2">
          &copy; {new Date().getFullYear()} RajnishDocs. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
