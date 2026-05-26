"use client";

import React from "react";
import { Brain, HelpCircle, CheckCircle, Lightbulb, Keyboard } from "lucide-react";
import { ShortcutItem } from "../data/courses";
import AppleLogo from "./AppleLogo";

interface TipBoxProps {
  type: "remember" | "dontworry" | "trythis" | "mactip" | "shortcuts";
  text?: string;
  items?: string[];
  shortcutsList?: ShortcutItem[];
}

export default function TipBox({ type, text, items, shortcutsList }: TipBoxProps) {
  // Styles configuration based on callout types
  const getBoxConfig = () => {
    switch (type) {
      case "remember":
        return {
          icon: <Brain className="w-5 h-5 text-violet-500 dark:text-violet-400 shrink-0" />,
          title: "Remember",
          containerClass: "border-violet-500/30 dark:border-violet-500/20 bg-violet-500/5 text-slate-700 dark:text-slate-200",
          titleClass: "text-violet-800 dark:text-violet-300 font-bold",
        };
      case "dontworry":
        return {
          icon: <HelpCircle className="w-5 h-5 text-amber-500 dark:text-amber-400 shrink-0" />,
          title: "Don't Worry",
          containerClass: "border-amber-500/30 dark:border-amber-500/20 bg-amber-500/5 text-slate-700 dark:text-slate-200",
          titleClass: "text-amber-800 dark:text-amber-300 font-bold",
        };
      case "trythis":
        return {
          icon: <CheckCircle className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0" />,
          title: "Try This on Your Mac",
          containerClass: "border-emerald-500/30 dark:border-emerald-500/20 bg-emerald-500/5 text-slate-700 dark:text-slate-200",
          titleClass: "text-emerald-800 dark:text-emerald-300 font-bold",
        };
      case "mactip":
        return {
          icon: <Lightbulb className="w-5 h-5 text-cyan-500 dark:text-cyan-400 shrink-0" />,
          title: "Mac Tip",
          containerClass: "border-cyan-500/30 dark:border-cyan-500/20 bg-cyan-500/5 text-slate-700 dark:text-slate-200",
          titleClass: "text-cyan-800 dark:text-cyan-300 font-bold",
        };
      case "shortcuts":
        return {
          icon: <Keyboard className="w-5 h-5 text-violet-500 dark:text-violet-400 shrink-0" />,
          title: "⌨️ Mac Keyboard Shortcuts",
          containerClass: "border-violet-200/40 dark:border-slate-200/10 bg-slate-100 dark:bg-slate-950/45 text-slate-700 dark:text-slate-200",
          titleClass: "text-violet-600 dark:text-violet-400 font-bold",
        };
    }
  };

  const config = getBoxConfig();

  // Helper function to replace markdown bold patterns, code, and links
  const renderFormattedText = (rawText: string) => {
    // Basic parser for **bold**, `code`, and [link](url)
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
          <code key={index} className="px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 font-mono text-cyan-600 dark:text-cyan-400 text-xs break-all border border-slate-300 dark:border-slate-800">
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
                className="inline-block w-4 h-4 align-text-bottom mx-0.5 text-slate-800 dark:text-slate-100"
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

  return (
    <div className={`my-6 p-5 rounded-xl border flex gap-4 transition-all hover:scale-[1.01] ${config.containerClass}`}>
      <div className="mt-0.5">{config.icon}</div>
      <div className="flex-1 space-y-2">
        <h4 className={`font-heading text-sm uppercase tracking-wider ${config.titleClass}`}>
          {config.title}
        </h4>
        
        {/* Render text paragraphs if available */}
        {text && (
          <p className="text-sm md:text-base leading-relaxed">
            {replaceAppleEmoji(renderFormattedText(text))}
          </p>
        )}

        {/* Render checklist for trythis */}
        {items && items.length > 0 && (
          <ol className="list-decimal pl-5 space-y-2 text-sm md:text-base leading-relaxed">
            {items.map((item, idx) => (
              <li key={idx} className="marker:text-slate-500 dark:marker:text-slate-400">
                {replaceAppleEmoji(renderFormattedText(item))}
              </li>
            ))}
          </ol>
        )}

        {/* Render shortcuts table */}
        {type === "shortcuts" && shortcutsList && (
          <div className="overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700/30 mt-3">
            <table className="w-full text-left border-collapse text-xs md:text-sm font-sans">
              <thead>
                <tr className="bg-slate-200/60 dark:bg-slate-800/30 border-b border-slate-200 dark:border-slate-700/30">
                  <th className="px-3 py-2 text-slate-500 dark:text-slate-400 font-semibold w-2/5 min-w-[110px]">Shortcuts</th>
                  <th className="px-3 py-2 text-slate-500 dark:text-slate-400 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700/20">
                {shortcutsList.map((item, idx) => (
                  <tr key={idx} className="hover:bg-slate-200/40 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="px-3 py-2.5 align-top">
                      <kbd className="inline-block px-2 py-1 rounded bg-slate-800 dark:bg-slate-800 border border-slate-600 dark:border-slate-700/50 font-mono text-cyan-300 dark:text-cyan-300 text-[11px] shadow-sm leading-snug break-all whitespace-normal max-w-full">
                        {item.keys}
                      </kbd>
                    </td>
                    <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300 align-top">{item.desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
