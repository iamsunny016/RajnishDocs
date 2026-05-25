import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbsProps {
  courseName: string;
  lessonTitle: React.ReactNode;
}

export default function Breadcrumbs({
  courseName,
  lessonTitle,
}: BreadcrumbsProps) {
  return (
    <nav className="flex items-center space-x-1.5 md:space-x-2 text-xs md:text-sm text-slate-500 dark:text-slate-400 font-medium mb-6 flex-wrap">
      <Link
        href="/"
        className="flex items-center gap-1 hover:text-violet-500 dark:hover:text-cyan-400 transition-colors"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </Link>

      <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />

      <span className="text-slate-600 dark:text-slate-300 font-semibold max-w-[120px] md:max-w-none truncate shrink-0">
        {courseName}
      </span>

      <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-slate-600 shrink-0" />

      <span className="text-slate-400 dark:text-slate-500 truncate max-w-[150px] md:max-w-none">
        {lessonTitle}
      </span>
    </nav>
  );
}
