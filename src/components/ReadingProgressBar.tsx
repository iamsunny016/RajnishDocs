"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setProgress(currentProgress);
      } else {
        setProgress(0);
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    // Initial calculation on page load/change
    setTimeout(handleScroll, 100);

    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  return (
    <div className="fixed top-0 left-0 w-full h-[3px] bg-transparent z-50 pointer-events-none">
      <div
        className="h-full bg-gradient-to-r from-violet-600 via-cyan-500 to-emerald-500 shadow-[0_0_10px_rgba(124,58,237,0.5)] transition-all duration-75"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
