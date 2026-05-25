"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronDown, ChevronRight, CheckCircle2, RotateCcw } from "lucide-react";
import { coursesData, Course } from "../data/courses";
import { useApp } from "../context/AppContext";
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

export default function Sidebar() {
  const params = useParams();
  const {
    progress,
    resetCourseProgress,
    isLessonCompleted,
  } = useApp();

  const activeCourseId = params.courseId as string;
  const activeLessonId = params.lessonId as string;

  // Track expanded courses in desktop/mobile
  const [expandedCourses, setExpandedCourses] = useState<Record<string, boolean>>({});

  // Auto-expand active course on mount or path change
  useEffect(() => {
    if (activeCourseId) {
      setExpandedCourses((prev) => ({
        ...prev,
        [activeCourseId]: true,
      }));
    }
  }, [activeCourseId]);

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

  // Shared inner list structure for desktop and mobile
  const renderSidebarContent = () => (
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
  );

  return (
    <>
      {/* 1. DESKTOP SIDEBAR (Visible only on screens > 1024px) */}
      <aside className="hidden lg:block w-[280px] shrink-0 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto pr-4 border-r border-slate-200/10 custom-sidebar">
        {renderSidebarContent()}
      </aside>

      {/* 2. TABLET COLLAPSED SIDEBAR (Visible only on screens 768px - 1024px) */}
      <aside className="hidden md:block lg:hidden w-20 shrink-0 sticky top-24 max-h-[calc(100vh-120px)] overflow-y-auto border-r border-slate-200/10 flex flex-col items-center py-2 space-y-4">
        {coursesData.map((course) => {
          const isActive = activeCourseId === course.id;
          const { pct } = getCourseProgress(course);
          const firstLessonId = course.lessons[0]?.id || "intro";

          return (
            <div key={course.id} className="relative group flex flex-col items-center">
              <Link
                href={`/learn/${course.id}/${firstLessonId}`}
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl transition-all border ${
                  isActive
                    ? "bg-violet-600/10 border-violet-500 text-violet-400 shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                    : "bg-slate-200/50 dark:bg-slate-800/40 border-slate-200/10 hover:bg-slate-200/80 dark:hover:bg-slate-800/80 text-slate-400 hover:scale-105"
                }`}
              >
                {course.emoji}
                {/* Circular indicator for tablet progress */}
                {pct > 0 && (
                  <div
                    className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border border-slate-900 text-[8px] font-bold text-white flex items-center justify-center shadow-md font-mono"
                    title={`${pct}% completed`}
                  >
                    ✓
                  </div>
                )}
              </Link>

              {/* Tooltip on hover */}
              <div className="absolute left-16 top-1/2 -translate-y-1/2 w-48 scale-0 group-hover:scale-100 transition-all origin-left duration-200 bg-slate-950/95 border border-slate-800 rounded-xl p-3 text-xs shadow-2xl z-50 text-slate-200 pointer-events-none">
                <p className="font-bold text-cyan-400 mb-1">{course.name}</p>
                <p className="text-slate-400 leading-normal mb-1.5">{course.shortDesc}</p>
                <div className="flex items-center justify-between text-[9px] font-bold text-slate-500">
                  <span>{course.difficulty}</span>
                  <span>{pct}% Done</span>
                </div>
              </div>
            </div>
          );
        })}
      </aside>
    </>
  );
}
