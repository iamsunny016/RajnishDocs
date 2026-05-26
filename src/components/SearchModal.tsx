"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, X, BookOpen, ArrowRight } from "lucide-react";
import { coursesData, Course, Lesson } from "../data/courses";
import Link from "next/link";
import { useApp } from "../context/AppContext";

interface SearchResult {
  course: Course;
  lesson: Lesson;
  matchText: string;
}

export default function SearchModal() {
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      document.body.style.overflow = "hidden"; // Lock page scroll
    } else {
      setQuery("");
      setResults([]);
      document.body.style.overflow = "unset";
    }
  }, [searchOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setSearchOpen]);

  // Perform search on query change
  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const lowerQuery = query.toLowerCase();
    const matches: SearchResult[] = [];

    coursesData.forEach((course) => {
      course.lessons.forEach((lesson) => {
        // Match in lesson title
        const titleMatch = lesson.title.toLowerCase().includes(lowerQuery);
        // Match in course name
        const courseMatch = course.name.toLowerCase().includes(lowerQuery);

        // Find match in content blocks
        let matchText = "";
        for (const block of lesson.content) {
          if (block.text) {
            const idx = block.text.toLowerCase().indexOf(lowerQuery);
            if (idx !== -1) {
              const start = Math.max(0, idx - 40);
              const end = Math.min(block.text.length, idx + 40);
              matchText = `...${block.text.substring(start, end).replace(/\n/g, " ")}...`;
              break;
            }
          }
          if (block.items) {
            const matchedItem = block.items.find((item) =>
              item.toLowerCase().includes(lowerQuery)
            );
            if (matchedItem) {
              const idx = matchedItem.toLowerCase().indexOf(lowerQuery);
              const start = Math.max(0, idx - 40);
              const end = Math.min(matchedItem.length, idx + 40);
              matchText = `...${matchedItem.substring(start, end)}...`;
              break;
            }
          }
          if (block.code) {
            const idx = block.code.toLowerCase().indexOf(lowerQuery);
            if (idx !== -1) {
              const start = Math.max(0, idx - 30);
              const end = Math.min(block.code.length, idx + 30);
              matchText = `code: ...${block.code.substring(start, end).replace(/\n/g, " ")}...`;
              break;
            }
          }
        }

        if (titleMatch || courseMatch || matchText) {
          // If no snippet matches, default to lesson description/title
          if (!matchText) {
            matchText = `Learn about ${lesson.title} in our comprehensive guide.`;
          }
          matches.push({
            course,
            lesson,
            matchText,
          });
        }
      });
    });

    setResults(matches);
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-16 md:pt-28">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md transition-opacity"
        onClick={() => setSearchOpen(false)}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl glass-panel shadow-2xl border border-slate-200 dark:border-violet-500/20 max-h-[80vh] flex flex-col transition-all transform scale-100 z-10">
        {/* Search Header */}
        <div className="flex items-center px-4 py-4 border-b border-slate-200 dark:border-slate-200/10 gap-3">
          <Search className="w-5 h-5 text-violet-600 dark:text-violet-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            className="w-full bg-transparent border-0 text-slate-800 dark:text-slate-100 focus:outline-none placeholder-slate-400 dark:placeholder-slate-500 text-lg font-sans"
            placeholder="Search across all Mac coding guides..."
            aria-label="Search across all Mac coding guides"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-2 py-0.5 rounded border border-slate-300 dark:border-slate-200/20 bg-slate-100 dark:bg-slate-800/50 text-[11px] font-medium text-slate-600 dark:text-slate-400 font-mono">
            ESC
          </kbd>
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-200/50 dark:hover:bg-slate-800/40 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 transition-colors min-w-[32px] min-h-[32px] flex items-center justify-center"
            aria-label="Close search"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {query.trim() === "" ? (
            <div className="py-12 text-center">
              <BookOpen className="w-12 h-12 text-slate-400 dark:text-slate-500 mx-auto mb-3 floating-element" />
              <p className="font-heading text-lg font-bold text-slate-800 dark:text-slate-300">
                Search RajnishDocs
              </p>
              <p className="text-sm mt-1 text-slate-500 dark:text-slate-400">
                Type commands, keybinds, or concepts. Mac-first only.
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-12 text-center">
              <span className="text-4xl">🔍</span>
              <p className="font-heading text-lg font-bold text-slate-800 dark:text-slate-300 mt-3">
                No results for &ldquo;{query}&rdquo;
              </p>
              <p className="text-sm mt-1 text-slate-500 dark:text-slate-400">
                Try searching for Brew, Xcode, Python, Git commit, or C++ cout.
              </p>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider px-1">
                Found {results.length} results
              </p>
              {results.map(({ course, lesson, matchText }, index) => (
                <Link
                  key={`${course.id}-${lesson.id}-${index}`}
                  href={`/learn/${course.id}/${lesson.id}`}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-start p-3.5 rounded-xl hover:bg-slate-200/40 dark:hover:bg-slate-800/50 border border-transparent hover:border-violet-500/20 transition-all group"
                >
                  <div className="p-2 rounded-lg bg-violet-500/10 text-violet-600 dark:text-violet-400 mr-3 mt-1 group-hover:scale-110 transition-transform">
                    <span className="text-lg">{course.emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center flex-wrap gap-2 mb-0.5">
                      <span className="text-xs font-semibold text-cyan-600 dark:text-cyan-400">
                        {course.name}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">•</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {lesson.readingTime}
                      </span>
                    </div>
                    <h4 className="font-heading text-base font-semibold text-slate-800 dark:text-slate-100 group-hover:text-violet-600 dark:group-hover:text-cyan-400 transition-colors">
                      {lesson.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-mono line-clamp-1">
                      {matchText}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-violet-600 dark:group-hover:text-violet-400 ml-2 self-center transition-all transform group-hover:translate-x-1" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
