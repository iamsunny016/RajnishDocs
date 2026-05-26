"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, CheckCircle2, RotateCcw } from "lucide-react";
import { coursesData, Course } from "../data/courses";
import { useApp } from "../context/AppContext";
import BookLogo from "./BookLogo";
import AppleLogo from "./AppleLogo";

// Helper to replace raw Apple emoji/symbol with bitten Apple logo element
const replaceAppleEmoji = (node: React.ReactNode): React.ReactNode => {
  if (node === null || node === undefined) return node;

  if (typeof node === "string") {
    if (node.includes("🍎") || node.includes("")) {
      const parts = node.split(/(🍎|)/g);
      return parts.map((part, idx) => {
        if (part === "🍎" || part === "") {
          return (
            <AppleLogo
              key={`apple-icon-${idx}`}
              className="inline-block w-3.5 h-3.5 align-text-bottom mx-0.5"
            />
          );
        }
        return part;
      });
    }
    return node;
  }

  if (Array.isArray(node)) {
    return node.map((child, idx) => {
      const result = replaceAppleEmoji(child);
      if (Array.isArray(result)) {
        return <React.Fragment key={idx}>{result}</React.Fragment>;
      }
      return result;
    });
  }

  if (React.isValidElement(node)) {
    if (node.props && node.props.children) {
      const processedChildren = replaceAppleEmoji(node.props.children);
      return React.cloneElement(node, undefined, processedChildren);
    }
  }

  return node;
};

export default function MobileDrawer() {
  const params = useParams();
  const pathname = usePathname();
  const {
    progress,
    resetCourseProgress,
    isLessonCompleted,
    mobileSidebarOpen,
    setMobileSidebarOpen,
  } = useApp();

  const activeCourseId = params.courseId as string;
  const activeLessonId = params.lessonId as string;

  // Track expanded courses
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({});

  // Auto-expand active course on path change
  useEffect(() => {
    if (activeCourseId) {
      setExpandedCourses((prev) => ({
        ...prev,
        [activeCourseId]: true,
      }));
    }
  }, [activeCourseId]);

  // Close mobile drawer on path change
  useEffect(() => {
    setMobileSidebarOpen(false);
  }, [pathname, setMobileSidebarOpen]);

  const toggleCourseExpand = (courseId: string) => {
    setExpandedCourses((prev) => ({
      ...prev,
      [courseId]: !prev[courseId],
    }));
  };

  const getCourseProgress = (course: Course) => {
    const completed = progress[course.id]?.length || 0;
    const total = course.lessonCount;
    const pct = Math.round((completed / total) * 100);
    return { completed, total, pct };
  };

  if (!mobileSidebarOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden flex">
      {/* Backdrop click to close */}
      <div
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        onClick={() => setMobileSidebarOpen(false)}
      />

      {/* Drawer Panel */}
      <div className="relative w-full max-w-[320px] bg-slate-50 dark:bg-[#0c0c20] border-r border-slate-200/10 p-6 flex flex-col h-full overflow-y-auto shadow-2xl z-10 transition-transform duration-300">
        {/* Header branding */}
        <div className="flex items-center gap-2 mb-6 border-b border-slate-200/10 pb-4 justify-between">
          <Link href="/" className="flex items-center gap-2 group" onClick={() => setMobileSidebarOpen(false)}>
            <BookLogo className="w-6 h-6" />
            <span className="font-heading font-bold text-lg animated-gradient-text">
              RajnishDocs
            </span>
          </Link>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="p-1 rounded-lg hover:bg-slate-200/20 dark:hover:bg-slate-800/40 text-slate-400 hover:text-slate-100 min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* Mobile Social Links */}
        <div className="flex items-center gap-3 mb-6 px-1">
          <a
            href="https://github.com/iamsunny016"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl bg-slate-200/50 dark:bg-slate-800/40 hover:bg-slate-200/80 dark:hover:bg-slate-800/80 border border-slate-200/10 text-slate-600 dark:text-slate-300 hover:text-violet-500 dark:hover:text-cyan-400 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center flex-1"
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
            className="p-2.5 rounded-xl bg-slate-200/50 dark:bg-slate-800/40 hover:bg-slate-200/80 dark:hover:bg-slate-800/80 border border-slate-200/10 text-slate-600 dark:text-slate-300 hover:text-violet-500 dark:hover:text-cyan-400 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center flex-1"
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
            className="p-2.5 rounded-xl bg-slate-200/50 dark:bg-slate-800/40 hover:bg-slate-200/80 dark:hover:bg-slate-800/80 border border-slate-200/10 text-slate-600 dark:text-slate-300 hover:text-violet-500 dark:hover:text-cyan-400 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center flex-1"
            aria-label="Instagram Profile"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        </div>

        {/* Content list */}
        <div className="space-y-6 select-none">
          {coursesData.map((course) => {
            const isExpanded = !!expandedCourses[course.id];
            const { completed, total, pct } = getCourseProgress(course);
            const isActiveCourse = activeCourseId === course.id;

            return (
              <div key={course.id} className="border-b border-slate-200/5 pb-4 last:border-0">
                {/* Course Header Toggle */}
                <div className="flex items-center justify-between group">
                  <button
                    onClick={() => toggleCourseExpand(course.id)}
                    className={`flex items-center gap-2.5 text-left font-heading font-bold text-sm hover:text-violet-500 dark:hover:text-cyan-400 transition-colors flex-1 py-2 ${
                      isActiveCourse ? "text-violet-600 dark:text-cyan-400" : "text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <span className="text-lg shrink-0">{course.emoji}</span>
                    <span className="truncate leading-snug">{course.name}</span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  
                  {/* Reset Course Progress Button */}
                  {completed > 0 && (
                    <button
                      onClick={() => resetCourseProgress(course.id)}
                      title="Reset Course Progress"
                      className="p-1 rounded hover:bg-slate-200/20 dark:hover:bg-slate-800/40 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-all shrink-0 min-w-[32px] min-h-[32px] flex items-center justify-center"
                      aria-label="Reset course progress"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Course Progress Mini Bar */}
                <div className="mt-1 px-1 flex items-center gap-2 text-[10px] text-slate-400 font-semibold font-mono">
                  <div className="flex-1 h-1 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-violet-500 to-cyan-500 rounded-full transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span>{completed}/{total}</span>
                </div>

                {/* Lessons List Accordion */}
                {isExpanded && (
                  <div className="mt-2 ml-4 border-l border-slate-200/10 dark:border-slate-800 pl-3.5 space-y-1">
                    {course.lessons.map((lesson) => {
                      const isActiveLesson = activeCourseId === course.id && activeLessonId === lesson.id;
                      const isCompleted = isLessonCompleted(course.id, lesson.id);

                      return (
                        <Link
                          key={lesson.id}
                          href={`/learn/${course.id}/${lesson.id}`}
                          onClick={() => setMobileSidebarOpen(false)}
                          className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg text-xs md:text-sm transition-all min-h-[40px] ${
                            isActiveLesson
                              ? "bg-violet-500/10 border-l-2 border-violet-500 text-violet-700 dark:text-cyan-400 font-semibold shadow-[0_0_15px_rgba(124,58,237,0.1)]"
                              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/10 dark:hover:bg-slate-800/20"
                          }`}
                        >
                          <span className="truncate leading-normal">{replaceAppleEmoji(lesson.title)}</span>
                          {isCompleted && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
