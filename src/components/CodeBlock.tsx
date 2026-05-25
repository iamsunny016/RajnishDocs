"use client";

import React, { useEffect, useState } from "react";
import Prism from "prismjs";
import { Copy, Check } from "lucide-react";
import AppleLogo from "./AppleLogo";

// Load components for syntax highlighting support
import "prismjs/components/prism-clike";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-python";
import "prismjs/components/prism-bash";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language = "plaintext" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    Prism.highlightAll();
  }, [code, language]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const getLanguageLabel = (lang: string) => {
    switch (lang.toLowerCase()) {
      case "html":
        return "HTML5";
      case "css":
        return "CSS3";
      case "javascript":
      case "js":
        return "JavaScript";
      case "python":
      case "py":
        return "Python 🐍";
      case "cpp":
      case "c++":
        return "C++ 💻";
      case "bash":
      case "sh":
      case "shell":
        return "Terminal";
      default:
        return lang.toUpperCase();
    }
  };

  return (
    <div className="relative my-6 rounded-xl overflow-hidden border border-slate-200/10 shadow-lg group">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-slate-200/50 dark:bg-slate-900 border-b border-slate-200/10">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 font-mono tracking-wide flex items-center gap-1.5 select-none">
          {getLanguageLabel(language)}
          {getLanguageLabel(language) === "Terminal" && (
            <AppleLogo className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
          )}
        </span>
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-200/30 dark:bg-slate-800 hover:bg-slate-200/50 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 hover:text-slate-800 dark:hover:text-slate-100 transition-all text-xs font-medium focus:outline-none min-h-[32px]"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-emerald-500">Copied! ✅</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Container */}
      <pre className={`language-${language.toLowerCase()} m-0`}>
        <code className={`language-${language.toLowerCase()}`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
