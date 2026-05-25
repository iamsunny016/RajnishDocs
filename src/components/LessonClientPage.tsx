"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, ThumbsUp, ThumbsDown, CheckCircle, AlertCircle } from "lucide-react";
import { coursesData } from "../data/courses";
import { useApp } from "../context/AppContext";
import Sidebar from "./Sidebar";
import TableOfContents from "./TableOfContents";
import Breadcrumbs from "./Breadcrumbs";
import CodeBlock from "./CodeBlock";
import TipBox from "./TipBox";
import AppleLogo from "./AppleLogo";

interface LessonClientPageProps {
  courseId: string;
  lessonId: string;
}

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
              className="inline-block w-4.5 h-4.5 align-text-bottom mx-0.5 text-slate-800 dark:text-slate-100"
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

export default function LessonClientPage({ courseId, lessonId }: LessonClientPageProps) {
  const router = useRouter();
  const { toggleLessonCompleted, isLessonCompleted } = useApp();

  // Find active course and lesson
  const course = coursesData.find((c) => c.id === courseId);
  const lesson = course?.lessons.find((l) => l.id === lessonId);

  // Was this helpful state
  const [feedback, setFeedback] = useState<"yes" | "no" | null>(null);
  const [showToast, setShowToast] = useState(false);

  // Scroll to top on lesson transition
  useEffect(() => {
    window.scrollTo(0, 0);
    setFeedback(null);
  }, [courseId, lessonId]);

  if (!course || !lesson) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 py-20 text-center space-y-4">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto floating-element" />
        <h1 className="font-heading text-2xl font-bold">Guide Not Found</h1>
        <p className="text-slate-500">We couldn&apos;t find the Mac programming docs you are looking for.</p>
        <button
          onClick={() => router.push("/")}
          className="px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all shadow-lg"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  // Calculate previous and next lessons across courses
  const courseIdx = coursesData.findIndex((c) => c.id === courseId);
  const lessonIdx = course.lessons.findIndex((l) => l.id === lessonId);

  let prevLink: string | null = null;
  let prevTitle: string | null = null;
  let nextLink: string | null = null;
  let nextTitle: string | null = null;

  // Determine Previous Lesson
  if (lessonIdx > 0) {
    const prevLesson = course.lessons[lessonIdx - 1];
    prevLink = `/learn/${course.id}/${prevLesson.id}`;
    prevTitle = prevLesson.title;
  } else if (courseIdx > 0) {
    const prevCourse = coursesData[courseIdx - 1];
    const lastLessonOfPrevCourse = prevCourse.lessons[prevCourse.lessons.length - 1];
    prevLink = `/learn/${prevCourse.id}/${lastLessonOfPrevCourse.id}`;
    prevTitle = `${prevCourse.name}: ${lastLessonOfPrevCourse.title}`;
  }

  // Determine Next Lesson
  if (lessonIdx < course.lessons.length - 1) {
    const nextLesson = course.lessons[lessonIdx + 1];
    nextLink = `/learn/${course.id}/${nextLesson.id}`;
    nextTitle = nextLesson.title;
  } else if (courseIdx < coursesData.length - 1) {
    const nextCourse = coursesData[courseIdx + 1];
    const firstLessonOfNextCourse = nextCourse.lessons[0];
    nextLink = `/learn/${nextCourse.id}/${firstLessonOfNextCourse.id}`;
    nextTitle = `${nextCourse.name}: ${firstLessonOfNextCourse.title}`;
  }

  const isCompleted = isLessonCompleted(course.id, lesson.id);

  const handleFeedback = (type: "yes" | "no") => {
    setFeedback(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Helper function to replace markdown bold patterns, code, and links
  const renderFormattedText = (rawText: string) => {
    const parts = rawText.split(/(\*\*.*?\*\*|`.*?`|\[.*?\]\(.*?\))/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={index} className="font-bold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={index}
            className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-cyan-600 dark:text-cyan-400 text-xs sm:text-sm break-all border border-slate-300 dark:border-slate-800"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith("[") && part.includes("](") && part.endsWith(")")) {
        const match = part.match(/\[(.*?)\]\((.*?)\)/);
        if (match) {
          const text = match[1];
          const url = match[2];
          return (
            <a
              key={index}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-600 dark:text-cyan-400 hover:underline font-semibold"
            >
              {text}
            </a>
          );
        }
      }
      return part;
    });
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-6 md:py-10">
      <div className="flex gap-8 relative items-start">
        
        {/* 1. LEFT COLUMN: Sticky Navigation Sidebar */}
        <Sidebar />

        {/* 2. CENTER COLUMN: Documentation Content */}
        <article className="flex-1 min-w-0 max-w-3xl mx-auto space-y-8 font-sans">
          
          {/* Breadcrumbs & Reading Info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/10 pb-4">
            <Breadcrumbs
              courseName={course.name}
              lessonTitle={replaceAppleEmoji(lesson.title)}
            />
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-mono tracking-wide bg-slate-200/30 dark:bg-slate-800/40 px-2.5 py-1 rounded-full border border-slate-200/5 self-start md:self-auto">
              {lesson.readingTime}
            </span>
          </div>

          {/* Heading */}
          <header className="space-y-3">
            <div className="inline-flex items-center gap-1 text-xs font-bold text-violet-600 dark:text-cyan-400 uppercase tracking-widest font-heading">
              <span>{course.emoji}</span> {course.name}
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white leading-[1.15]">
              {replaceAppleEmoji(lesson.title)}
            </h1>
          </header>

          {/* Table of Contents - Collapsible Accordion (Mobile View Only) */}
          <TableOfContents content={lesson.content} isMobileAccordion={true} />

          {/* Core Lesson Blocks */}
          <div className="space-y-6 text-slate-700 dark:text-slate-300 text-base md:text-[17px] leading-relaxed">
            {lesson.content.map((block, idx) => {
              switch (block.type) {
                case "p":
                  return (
                    <p key={idx} id={`sec-${idx}`} className="text-slate-700 dark:text-slate-300">
                      {replaceAppleEmoji(renderFormattedText(block.text || ""))}
                    </p>
                  );
                case "ul":
                  return (
                    <ul key={idx} className="list-disc pl-6 space-y-2.5">
                      {block.items?.map((item, itemIdx) => (
                        <li key={itemIdx} className="marker:text-violet-500 dark:marker:text-cyan-500">
                          {replaceAppleEmoji(renderFormattedText(item))}
                        </li>
                      ))}
                    </ul>
                  );
                case "ol":
                  return (
                    <ol key={idx} className="list-decimal pl-6 space-y-2.5">
                      {block.items?.map((item, itemIdx) => (
                        <li key={itemIdx} className="marker:text-slate-500 font-medium">
                          {replaceAppleEmoji(renderFormattedText(item))}
                        </li>
                      ))}
                    </ol>
                  );
                case "code":
                  return (
                    <CodeBlock
                      key={idx}
                      code={block.code || ""}
                      language={block.language || "javascript"}
                    />
                  );
                case "remember":
                case "dontworry":
                case "trythis":
                case "mactip":
                case "shortcuts":
                  return (
                    <TipBox
                      key={idx}
                      type={block.type}
                      text={block.text}
                      items={block.items}
                      shortcutsList={block.shortcutsList}
                    />
                  );
                default:
                  return null;
              }
            })}
          </div>

          {/* Complete Lesson Check Button */}
          <div className="pt-8 border-t border-slate-200/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-full border transition-all ${
                isCompleted 
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-500" 
                  : "bg-slate-200/10 border-slate-200/10 text-slate-500"
              }`}>
                <CheckCircle className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold">Lesson Progress</p>
                <p className="text-xs text-slate-500">
                  {isCompleted ? "Completed! Green checkmark shown in sidebar." : "Uncompleted. Toggle using the button."}
                </p>
              </div>
            </div>
            <button
              onClick={() => toggleLessonCompleted(course.id, lesson.id)}
              className={`w-full sm:w-auto px-6 py-3 rounded-xl font-heading font-bold text-sm transition-all duration-300 min-h-[44px] flex items-center justify-center gap-2 border ${
                isCompleted
                  ? "bg-emerald-600/10 hover:bg-emerald-600/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/30"
                  : "bg-violet-600 hover:bg-violet-500 text-white border-transparent shadow-[0_0_15px_rgba(124,58,237,0.4)]"
              }`}
            >
              {isCompleted ? "✓ Completed! Click to undo" : "Mark as Completed ✅"}
            </button>
          </div>

          {/* Feedback Widget */}
          <div className="p-6 rounded-2xl glass-panel border border-slate-200/10 flex flex-col sm:flex-row items-center justify-between gap-4 bg-slate-200/5 my-8">
            <div>
              <h4 className="font-heading font-bold text-sm tracking-wide">
                Was this guide helpful?
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Help us refine these Mac-friendly tutorials.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => handleFeedback("yes")}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all min-h-[44px] ${
                  feedback === "yes"
                    ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 scale-105"
                    : "border-slate-200/10 hover:border-emerald-500/30 text-slate-500 dark:text-slate-400 hover:text-emerald-500"
                }`}
                aria-label="Thumbs up"
              >
                <ThumbsUp className="w-4 h-4" /> Yes
              </button>
              <button
                onClick={() => handleFeedback("no")}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all min-h-[44px] ${
                  feedback === "no"
                    ? "bg-red-500/15 border-red-500/30 text-red-600 dark:text-red-400 scale-105"
                    : "border-slate-200/10 hover:border-red-500/30 text-slate-500 dark:text-slate-400 hover:text-red-500"
                }`}
                aria-label="Thumbs down"
              >
                <ThumbsDown className="w-4 h-4" /> No
              </button>
            </div>
          </div>

          {/* Feedback Toast */}
          {showToast && (
            <div className="fixed bottom-6 left-6 z-50 px-4 py-3 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs md:text-sm font-semibold shadow-2xl flex items-center gap-2 animate-bounce">
              <AppleLogo className="w-4 h-4 text-violet-400" />
              <span>Thank you for your feedback! 🚀</span>
            </div>
          )}

          {/* Bottom Next/Prev Lesson Navigation */}
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-slate-200/10">
            {prevLink ? (
              <Link
                href={prevLink}
                className="flex items-center p-4 rounded-xl border border-slate-200/10 hover:border-violet-500/30 bg-slate-200/5 dark:bg-slate-900/10 hover:bg-slate-200/10 dark:hover:bg-slate-800/20 text-left transition-all group min-h-[72px]"
              >
                <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:text-violet-500 mr-2 shrink-0 transition-transform transform group-hover:-translate-x-0.5" />
                <div className="min-w-0">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Previous Guide
                  </p>
                  <p className="text-xs md:text-sm font-heading font-bold text-slate-800 dark:text-slate-200 truncate group-hover:text-violet-500 dark:group-hover:text-cyan-400 transition-colors mt-0.5">
                    {replaceAppleEmoji(prevTitle)}
                  </p>
                </div>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextLink && (
              <Link
                href={nextLink}
                className="flex items-center justify-between p-4 rounded-xl border border-slate-200/10 hover:border-violet-500/30 bg-slate-200/5 dark:bg-slate-900/10 hover:bg-slate-200/10 dark:hover:bg-slate-800/20 text-right transition-all group min-h-[72px]"
              >
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                    Next Guide
                  </p>
                  <p className="text-xs md:text-sm font-heading font-bold text-slate-800 dark:text-slate-200 truncate group-hover:text-violet-500 dark:group-hover:text-cyan-400 transition-colors mt-0.5">
                    {replaceAppleEmoji(nextTitle)}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-violet-500 ml-2 shrink-0 transition-transform transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </nav>

        </article>

        {/* 3. RIGHT COLUMN: Sticky Outline Table of Contents */}
        <TableOfContents content={lesson.content} />

      </div>
    </div>
  );
}
