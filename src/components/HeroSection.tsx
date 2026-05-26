"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import AppleLogo from "./AppleLogo";

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return server-renderable basic layout placeholder during SSR
    return (
      <section className="relative px-4 pt-12 pb-16 md:pt-20 md:pb-24 max-w-[1400px] mx-auto text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-750 font-sans text-xs md:text-sm font-bold tracking-wider uppercase mb-2">
            <AppleLogo className="w-4 h-4 text-violet-600" /> Mac Only Programming Guides
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
            Learn Coding. <br className="hidden sm:inline" />
            <span className="animated-gradient-text">For Real This Time. 🚀</span>
          </h1>
          <p className="text-slate-700 text-base sm:text-lg md:text-xl font-sans max-w-2xl mx-auto leading-relaxed">
            RajnishDocs makes programming simple, fun, and easy to understand. Written specifically for Mac users.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/learn/html-basics/what-is-html" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-violet-600 text-white font-heading font-bold text-base md:text-lg">
              Start Learning →
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Base card styles with glow backdrop configuration
  const glassStyle = {
    backdropFilter: "blur(24px)",
    WebkitBackdropFilter: "blur(24px)",
    boxShadow:
      "0 0 0 1px inset rgba(255, 255, 255, 0.08), 0 1px 2px rgba(0, 0, 0, 0.01)",
  };

  const darkGlassStyle = "dark:bg-[rgba(10,15,35,0.7)] dark:border-[rgba(255,255,255,0.06)]";
  const lightGlassStyle = "bg-[rgba(255,255,255,0.7)] border-[rgba(0,0,0,0.04)]";

  return (
    <section className="relative px-4 pt-12 pb-16 md:pt-20 md:pb-24 max-w-[1400px] mx-auto text-center overflow-hidden">
      
      {/* ========================================================
          CARD 1: LEFT TOP (Install Git via Brew)
          ======================================================== */}
      <motion.div
        className="hidden md:block absolute left-2 lg:left-6 xl:left-8 top-12 lg:top-16 z-0 pointer-events-none select-none text-left opacity-45 dark:opacity-40 max-w-[240px] lg:max-w-[270px]"
        animate={{ y: [-10, 10] }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          duration: 12,
        }}
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400 to-indigo-500 dark:from-cyan-500 dark:to-purple-600 opacity-15 dark:opacity-20 blur-[50px] rounded-3xl -z-10" />
        
        {/* Card Body */}
        <div
          className={`rounded-3xl border p-4 ${lightGlassStyle} ${darkGlassStyle}`}
          style={glassStyle}
        >
          {/* Mac controls */}
          <div className="flex items-center gap-1.5 pb-3 border-b border-slate-150 dark:border-slate-800/80 bg-transparent">
            <span className="w-2 h-2 rounded-full bg-red-400 dark:bg-red-500/70" />
            <span className="w-2 h-2 rounded-full bg-yellow-400 dark:bg-yellow-500/70" />
            <span className="w-2 h-2 rounded-full bg-green-400 dark:bg-green-500/70" />
            <span className="ml-auto text-[9px] text-slate-400 dark:text-slate-500 font-mono">Terminal</span>
          </div>
          <div className="pt-3 font-mono text-[11px] lg:text-xs leading-relaxed space-y-1">
            <p className="text-violet-600 dark:text-violet-400 font-semibold select-none"># Install Git via Brew</p>
            <p className="text-slate-800 dark:text-slate-100 font-semibold">brew install git</p>
            <p className="text-emerald-600 dark:text-cyan-400">git --version</p>
          </div>
        </div>
      </motion.div>

      {/* ========================================================
          CARD 2: RIGHT TOP (const user = await db.user.findUnique())
          ======================================================== */}
      <motion.div
        className="hidden md:block absolute right-2 lg:right-6 xl:right-8 top-16 lg:top-20 z-0 pointer-events-none select-none text-left opacity-45 dark:opacity-40 max-w-[240px] lg:max-w-[280px]"
        animate={{ y: [10, -10] }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          duration: 14,
          delay: 1,
        }}
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-400 to-pink-500 dark:from-purple-500 dark:to-cyan-400 opacity-15 dark:opacity-20 blur-[50px] rounded-3xl -z-10" />

        {/* Card Body */}
        <div
          className={`rounded-3xl border p-4 ${lightGlassStyle} ${darkGlassStyle}`}
          style={glassStyle}
        >
          {/* Mac controls */}
          <div className="flex items-center gap-1.5 pb-3 border-b border-slate-150 dark:border-slate-800/80 bg-transparent">
            <span className="w-2 h-2 rounded-full bg-red-400 dark:bg-red-500/70" />
            <span className="w-2 h-2 rounded-full bg-yellow-400 dark:bg-yellow-500/70" />
            <span className="w-2 h-2 rounded-full bg-green-400 dark:bg-green-500/70" />
            <span className="ml-auto text-[9px] text-slate-400 dark:text-slate-500 font-mono">db.ts</span>
          </div>
          <div className="pt-3 font-mono text-[11px] lg:text-xs leading-relaxed">
            <p className="text-slate-800 dark:text-slate-200">
              <span className="text-violet-600 dark:text-purple-400">const</span> user = <span className="text-violet-600 dark:text-purple-400">await</span> db.user.
            </p>
            <p className="text-cyan-600 dark:text-cyan-400 pl-4 font-semibold">findUnique()</p>
          </div>
        </div>
      </motion.div>

      {/* ========================================================
          CARD 3: LEFT BOTTOM (backdrop-filter: blur(20px))
          ======================================================== */}
      <motion.div
        className="hidden lg:block absolute left-8 lg:left-14 xl:left-20 bottom-8 z-0 pointer-events-none select-none text-left opacity-45 dark:opacity-40 max-w-[210px] lg:max-w-[250px]"
        animate={{ y: [-12, 12] }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          duration: 13,
          delay: 0.5,
        }}
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-indigo-500 dark:from-indigo-600 dark:to-cyan-400 opacity-15 dark:opacity-20 blur-[55px] rounded-3xl -z-10" />

        {/* Card Body */}
        <div
          className={`rounded-3xl border p-4 ${lightGlassStyle} ${darkGlassStyle}`}
          style={glassStyle}
        >
          {/* Mac controls */}
          <div className="flex items-center gap-1.5 pb-3 border-b border-slate-150 dark:border-slate-800/80 bg-transparent">
            <span className="w-2 h-2 rounded-full bg-red-400 dark:bg-red-500/70" />
            <span className="w-2 h-2 rounded-full bg-yellow-400 dark:bg-yellow-500/70" />
            <span className="w-2 h-2 rounded-full bg-green-400 dark:bg-green-500/70" />
            <span className="ml-auto text-[9px] text-slate-400 dark:text-slate-500 font-mono">style.css</span>
          </div>
          <div className="pt-3 font-mono text-[11px] lg:text-xs leading-relaxed space-y-1">
            <p className="text-slate-550 dark:text-slate-450 font-semibold select-none">.glass-panel &#123;</p>
            <p className="text-violet-600 dark:text-cyan-400 pl-4">
              backdrop-filter: <span className="text-emerald-600 dark:text-emerald-400">blur(20px)</span>;
            </p>
            <p className="text-slate-550 dark:text-slate-450">&#125;</p>
          </div>
        </div>
      </motion.div>

      {/* ========================================================
          CARD 4: RIGHT BOTTOM (<Dashboard />)
          ======================================================== */}
      <motion.div
        className="hidden lg:block absolute right-8 lg:right-14 xl:right-20 bottom-10 z-0 pointer-events-none select-none text-left opacity-45 dark:opacity-40 max-w-[200px] lg:max-w-[230px]"
        animate={{ y: [12, -12] }}
        transition={{
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
          duration: 15,
          delay: 2,
        }}
      >
        {/* Glow behind card */}
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-400 to-pink-400 dark:from-purple-600 dark:to-indigo-500 opacity-15 dark:opacity-20 blur-[55px] rounded-3xl -z-10" />

        {/* Card Body */}
        <div
          className={`rounded-3xl border p-4 ${lightGlassStyle} ${darkGlassStyle}`}
          style={glassStyle}
        >
          {/* Mac controls */}
          <div className="flex items-center gap-1.5 pb-3 border-b border-slate-150 dark:border-slate-800/80 bg-transparent">
            <span className="w-2 h-2 rounded-full bg-red-400 dark:bg-red-500/70" />
            <span className="w-2 h-2 rounded-full bg-yellow-400 dark:bg-yellow-500/70" />
            <span className="w-2 h-2 rounded-full bg-green-400 dark:bg-green-500/70" />
            <span className="ml-auto text-[9px] text-slate-400 dark:text-slate-500 font-mono">App.tsx</span>
          </div>
          <div className="pt-3 font-mono text-[11px] lg:text-xs leading-relaxed space-y-0.5">
            <p className="text-slate-800 dark:text-slate-200">
              <span className="text-violet-600 dark:text-purple-400">return</span> (
            </p>
            <p className="text-indigo-650 dark:text-cyan-300 pl-4 font-semibold">
              &lt;Dashboard /&gt;
            </p>
            <p className="text-slate-800 dark:text-slate-200">);</p>
          </div>
        </div>
      </motion.div>

      {/* ========================================================
          HERO MAIN CONTENT CONTAINER
          ======================================================== */}
      <div className="max-w-3xl mx-auto space-y-8 relative z-10 select-none">
        
        {/* Mac guides tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 dark:bg-violet-500/15 border border-violet-500/20 text-violet-750 dark:text-violet-300 font-sans text-xs md:text-sm font-bold tracking-wider uppercase mb-4">
          <AppleLogo className="w-4 h-4 text-violet-600 dark:text-violet-400" /> Mac Only Programming Guides
        </div>
        
        {/* Main title */}
        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight px-4">
          Learn Coding. <br className="hidden sm:inline" />
          <span className="animated-gradient-text">For Real This Time. 🚀</span>
        </h1>

        {/* Supporting description */}
        <p className="text-slate-700 dark:text-slate-350 text-base sm:text-lg md:text-xl font-sans max-w-2xl mx-auto leading-relaxed px-4">
          RajnishDocs makes programming simple, fun, and easy to understand. Written specifically for <strong className="font-bold text-slate-900 dark:text-white">Mac users</strong> with real-world analogies. Designed for complete beginners.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 px-4">
          <Link
            href="/learn/html-basics/what-is-html"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-heading font-bold text-base md:text-lg shadow-[0_4px_24px_rgba(124,58,237,0.25)] hover:shadow-[0_4px_32px_rgba(124,58,237,0.45)] hover:scale-[1.03] active:scale-95 transition-all text-center focus-visible:ring-2 focus-visible:ring-violet-500 focus:outline-none"
            aria-label="Start learning programming basics"
          >
            Start Learning →
          </Link>
          <a
            href="#courses-grid"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white border border-slate-200 hover:border-violet-500/50 hover:bg-slate-50 dark:bg-white/5 dark:border-slate-200/10 dark:hover:bg-slate-800/30 text-slate-800 dark:text-slate-100 font-heading font-semibold text-base md:text-lg shadow-sm hover:shadow hover:scale-[1.03] active:scale-95 transition-all text-center focus-visible:ring-2 focus-visible:ring-violet-500 focus:outline-none"
            aria-label="Browse all course topics"
          >
            Browse Topics
          </a>
        </div>
      </div>
    </section>
  );
}
