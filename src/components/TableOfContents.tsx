"use client";

import React, { useState, useEffect } from "react";
import { List, ChevronDown, ChevronUp } from "lucide-react";
import { ContentBlock } from "../data/courses";

interface TableOfContentsProps {
  content: ContentBlock[];
  isMobileAccordion?: boolean;
}

interface HeadingItem {
  id: string;
  text: string;
}

export default function TableOfContents({
  content,
  isMobileAccordion = false,
}: TableOfContentsProps) {
  const [headings, setHeadings] = useState<HeadingItem[]>([]);
  const [activeId, setActiveId] = useState("");
  const [mobileExpanded, setMobileExpanded] = useState(false);

  // Extract headings from ContentBlocks
  useEffect(() => {
    const list: HeadingItem[] = [];
    content.forEach((block, idx) => {
      if (block.type === "p" && block.text) {
        // Match bold text at the beginning of a paragraph, e.g. **Step 1 — ...**
        const match = block.text.match(/^\*\*(.*?)\*\*/);
        if (match) {
          list.push({
            id: `sec-${idx}`,
            text: match[1].replace(/[:#]/g, "").trim(),
          });
        }
      }
    });
    setHeadings(list);
  }, [content]);

  // Scroll spy implementation
  useEffect(() => {
    if (headings.length === 0) return;

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120; // offset for sticky header

      // Find which heading is currently active
      let currentActive = headings[0].id;
      for (const heading of headings) {
        const el = document.getElementById(heading.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (scrollPosition >= top) {
            currentActive = heading.id;
          }
        }
      }
      setActiveId(currentActive);
    };

    window.addEventListener("scroll", handleScroll);
    // Trigger scroll spy on mount
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100; // navbar offset
      const bodyRect = document.body.getBoundingClientRect().top;
      const elRect = el.getBoundingClientRect().top;
      const elPosition = elRect - bodyRect;
      const offsetPosition = elPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // Close mobile accordion if clicked
      setMobileExpanded(false);
    }
  };

  if (headings.length === 0) return null;

  // 1. MOBILE ACCORDION (inside content area, visible on mobile & tablet)
  if (isMobileAccordion) {
    return (
      <div className="lg:hidden my-6 border border-slate-200/10 dark:border-slate-800 rounded-xl overflow-hidden bg-slate-200/20 dark:bg-slate-900/30">
        <button
          onClick={() => setMobileExpanded(!mobileExpanded)}
          className="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200/30 dark:hover:bg-slate-800/40 transition-colors min-h-[44px]"
        >
          <span className="flex items-center gap-2">
            <List className="w-4 h-4 text-violet-500" />
            On this page
          </span>
          {mobileExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        {mobileExpanded && (
          <div className="px-4 py-2 border-t border-slate-200/10 dark:border-slate-800 flex flex-col gap-2">
            {headings.map((heading) => (
              <button
                key={heading.id}
                onClick={() => scrollToHeading(heading.id)}
                className={`text-left text-xs py-1.5 hover:text-violet-500 dark:hover:text-cyan-400 transition-colors min-h-[32px] ${
                  activeId === heading.id
                    ? "text-violet-600 dark:text-cyan-400 font-bold"
                    : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {heading.text}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  // 2. DESKTOP STICKY TOC (visible on screen size > 1024px)
  return (
    <nav className="hidden lg:block w-[200px] shrink-0 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto pl-4 border-l border-slate-200/10">
      <h3 className="font-heading text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-1.5">
        <List className="w-3.5 h-3.5 text-violet-500" /> On this page
      </h3>
      <div className="space-y-3 flex flex-col text-xs md:text-sm font-sans select-none">
        {headings.map((heading) => {
          const isActive = activeId === heading.id;
          return (
            <button
              key={heading.id}
              onClick={() => scrollToHeading(heading.id)}
              className={`text-left leading-normal transition-all hover:translate-x-0.5 ${
                isActive
                  ? "text-violet-600 dark:text-cyan-400 font-bold border-l-2 border-violet-500 dark:border-cyan-400 pl-2 -ml-2"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              {heading.text}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
