import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { coursesData } from "../data/courses";
import { ArrowRight, CheckCircle2, Star, BookOpen } from "lucide-react";
import BookLogo from "../components/BookLogo";
import AppleLogo from "../components/AppleLogo";

export const metadata: Metadata = {
  title: "RajnishDocs - Docs You'll Actually Enjoy Reading 🚀 ",
  description: "Learn coding so simply, even a 6th grader gets it! Mac-friendly programming guides written for complete beginners by Rajnish Kumar.",
};

export default function HomePage() {
  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Animated Hero Background */}
      <div className="absolute inset-0 animated-hero-bg opacity-40 dark:opacity-30 -z-10" />

      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-16 md:pt-20 md:pb-24 max-w-[1400px] mx-auto text-center">
        {/* Floating background decorative snippets (Hidden on Mobile) */}
        <div className="hidden lg:block absolute left-10 top-20 opacity-30 select-none pointer-events-none text-left font-mono text-sm bg-slate-950/85 dark:bg-slate-900/40 text-slate-200 dark:text-cyan-400 p-4 rounded-xl border border-slate-200 dark:border-white/5 backdrop-blur-sm floating-element shadow-xl">
          <p className="text-violet-500 dark:text-violet-400"># Install Git via Brew</p>
          <p>brew install git</p>
          <p className="text-emerald-500 dark:text-emerald-400">git --version</p>
        </div>
        <div className="hidden lg:block absolute right-10 top-24 opacity-30 select-none pointer-events-none text-left font-mono text-sm bg-slate-950/85 dark:bg-slate-900/40 text-slate-200 dark:text-purple-400 p-4 rounded-xl border border-slate-200 dark:border-white/5 backdrop-blur-sm floating-element shadow-xl" style={{ animationDelay: "2s" }}>
          <p className="text-slate-400">def greet_mac(user):</p>
          <p className="flex items-center gap-0.5">  print(f&ldquo;Hello {`{user}`} <AppleLogo className="w-3.5 h-3.5 text-slate-200 inline-block align-middle" />&rdquo;)</p>
          <p className="text-cyan-500 dark:text-cyan-400">greet_mac(&ldquo;Rajnish&rdquo;)</p>
        </div>
        <div className="hidden xl:block absolute left-16 bottom-10 opacity-20 select-none pointer-events-none text-left font-mono text-xs bg-slate-950/85 dark:bg-slate-900/40 text-slate-200 dark:text-emerald-400 p-4 rounded-xl border border-slate-200 dark:border-white/5 backdrop-blur-sm floating-element shadow-xl" style={{ animationDelay: "4s" }}>
          <p className="text-violet-500 dark:text-violet-400">#include &lt;iostream&gt;</p>
          <p>int main() &#123;</p>
          <p>    std::cout &lt;&lt; &ldquo;C++ Speed!&rdquo;;</p>
          <p>&#125;</p>
        </div>

        {/* Hero Content */}
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 dark:bg-violet-500/15 border border-violet-500/30 text-violet-700 dark:text-violet-300 font-sans text-xs md:text-sm font-semibold tracking-wider uppercase mb-2">
            <AppleLogo className="w-4 h-4 text-violet-600 dark:text-violet-400" /> Mac Only Programming Guides
          </div>
          
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-[1.1] tracking-tight">
            Learn Coding. <br className="hidden sm:inline" />
            <span className="animated-gradient-text">For Real This Time. 🚀</span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg md:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
            RajnishDocs makes programming simple, fun, and easy to understand. Written specifically for <strong className="font-bold text-slate-900 dark:text-white">Mac users</strong> with real-world analogies. Designed for complete beginners.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/learn/html-basics/what-is-html"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-violet-600 text-white font-heading font-bold text-base md:text-lg shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:bg-violet-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] hover:scale-105 active:scale-95 transition-all text-center"
            >
              Start Learning →
            </Link>
            <a
              href="#courses-grid"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/5 border border-slate-300 dark:border-slate-200/10 hover:border-violet-500/50 hover:bg-slate-200/10 dark:hover:bg-slate-800/30 text-slate-800 dark:text-slate-100 font-heading font-semibold text-base md:text-lg transition-all text-center"
            >
              Browse Topics
            </a>
          </div>
        </div>
      </section>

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
      <section id="courses-grid" className="px-4 py-16 md:py-24 max-w-[1400px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Choose Your First Quest 🗺️
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
            Start from absolute zero. Click a course and build your skills block-by-block.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {coursesData.map((course) => {
            const firstLessonId = course.lessons[0]?.id || "intro";
            return (
              <div
                key={course.id}
                className="p-[1.5px] rounded-2xl bg-gradient-to-br from-violet-600/30 via-cyan-500/30 to-emerald-500/20 hover:from-violet-600 hover:via-cyan-400 hover:to-emerald-500 hover:shadow-[0_0_30px_rgba(124,58,237,0.25)] hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="w-full h-full rounded-[15px] bg-[#f8fafc]/90 dark:bg-[#0a0a1a]/95 backdrop-blur-lg p-6 md:p-8 flex flex-col justify-between min-h-[300px]">
                  <div>
                    {/* Large Icon with gradient */}
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-violet-600/20 to-cyan-500/20 border border-violet-500/20 flex items-center justify-center text-3xl shadow-inner mb-6">
                      {course.emoji}
                    </div>

                    {/* Course name & diff badge */}
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
                        {course.difficulty}
                      </span>
                      <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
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
                    className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-violet-600/10 hover:bg-violet-600 text-violet-700 dark:text-violet-300 hover:text-white font-heading font-semibold text-sm transition-all group/btn border border-violet-500/20 hover:border-transparent min-h-[44px]"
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
      <section className="border-t border-slate-200/10 px-4 py-16 md:py-24 max-w-[1400px] mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Why RajnishDocs? 🤔
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base">
            We tossed the textbook in the bin. Here is what we offer instead:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Mac First */}
          <div className="p-6 md:p-8 rounded-2xl glass-panel border border-slate-200/10 hover:border-violet-500/20 transition-all flex flex-col items-center text-center space-y-4 group">
            <div className="p-4 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 group-hover:scale-110 transition-transform">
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
          <div className="p-6 md:p-8 rounded-2xl glass-panel border border-slate-200/10 hover:border-cyan-500/20 transition-all flex flex-col items-center text-center space-y-4 group">
            <div className="p-4 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 group-hover:scale-110 transition-transform">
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
          <div className="p-6 md:p-8 rounded-2xl glass-panel border border-slate-200/10 hover:border-emerald-500/20 transition-all flex flex-col items-center text-center space-y-4 group">
            <div className="p-4 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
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
      <footer className="border-t border-slate-200/10 py-12 px-4 text-center text-sm text-slate-500 dark:text-slate-400">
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
