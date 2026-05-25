"use client";

import React from "react";

interface BookLogoProps {
  className?: string;
}

export default function BookLogo({ className = "w-8 h-8" }: BookLogoProps) {
  return (
    <svg
      className={`${className} filter drop-shadow-[0_0_8px_rgba(6,182,212,0.4)] dark:drop-shadow-[0_0_12px_rgba(6,182,212,0.6)] group-hover:scale-105 transition-all duration-300 shrink-0`}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ perspective: "800px" }}
    >
      <defs>
        <linearGradient id="book-logo-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7c3aed" />   {/* Violet */}
          <stop offset="50%" stopColor="#06b6d4" />  {/* Cyan */}
          <stop offset="100%" stopColor="#10b981" /> {/* Green */}
        </linearGradient>
        
        <style>{`
          .page-leaf {
            transform-origin: 16px center;
            transform-style: preserve-3d;
          }
          
          /* Continuous page flipping effect on parent group hover */
          .group:hover .page-leaf-1 {
            animation: flip-left-1 1.6s cubic-bezier(0.25, 1, 0.5, 1) infinite;
          }
          
          .group:hover .page-leaf-2 {
            animation: flip-left-2 1.6s cubic-bezier(0.25, 1, 0.5, 1) infinite;
            animation-delay: 0.5s;
          }

          .group:hover .page-leaf-3 {
            animation: flip-left-3 1.6s cubic-bezier(0.25, 1, 0.5, 1) infinite;
            animation-delay: 1.0s;
          }

          @keyframes flip-left-1 {
            0% {
              transform: rotateY(0deg);
              opacity: 1;
            }
            50% {
              transform: rotateY(-90deg);
              opacity: 0.9;
            }
            100% {
              transform: rotateY(-180deg);
              opacity: 0;
            }
          }

          @keyframes flip-left-2 {
            0% {
              transform: rotateY(0deg);
              opacity: 0;
            }
            1% {
              opacity: 1;
            }
            50% {
              transform: rotateY(-90deg);
              opacity: 0.9;
            }
            100% {
              transform: rotateY(-180deg);
              opacity: 0;
            }
          }

          @keyframes flip-left-3 {
            0% {
              transform: rotateY(0deg);
              opacity: 0;
            }
            1% {
              opacity: 1;
            }
            50% {
              transform: rotateY(-90deg);
              opacity: 0.9;
            }
            100% {
              transform: rotateY(-180deg);
              opacity: 0;
            }
          }
        `}</style>
      </defs>

      {/* Book Cover outline with gradient stroke */}
      <path
        d="M5 6C5 6 10 8.5 16 8.5C22 8.5 27 6 27 6V23C27 23 22 25.5 16 25.5C10 25.5 5 23 5 23V6Z"
        stroke="url(#book-logo-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Left Static Book Background Pages */}
      <path
        d="M16 8.5C11 8.5 6 6 6 6V22C6 22 11 24.5 16 24.5V8.5Z"
        fill="url(#book-logo-gradient)"
        className="opacity-30"
      />

      {/* Right Static Book Background Pages */}
      <path
        d="M16 8.5C21 8.5 26 6 26 6V22C26 22 21 24.5 16 24.5V8.5Z"
        fill="url(#book-logo-gradient)"
        className="opacity-30"
      />

      {/* Turning Page Leaf 3 (Back) */}
      <path
        d="M16 8.5C21 8.5 25.5 6.2 25.5 6.2V21.8C25.5 21.8 21 24.1 16 24.1V8.5Z"
        fill="url(#book-logo-gradient)"
        className="page-leaf page-leaf-3 opacity-0"
      />

      {/* Turning Page Leaf 2 (Middle) */}
      <path
        d="M16 8.5C21 8.5 25.5 6.2 25.5 6.2V21.8C25.5 21.8 21 24.1 16 24.1V8.5Z"
        fill="url(#book-logo-gradient)"
        className="page-leaf page-leaf-2 opacity-0"
      />

      {/* Turning Page Leaf 1 (Front) */}
      <path
        d="M16 8.5C21 8.5 25.5 6.2 25.5 6.2V21.8C25.5 21.8 21 24.1 16 24.1V8.5Z"
        fill="url(#book-logo-gradient)"
        className="page-leaf page-leaf-1"
      />

      {/* Spine line */}
      <path
        d="M16 5V26.5"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="opacity-90"
      />
    </svg>
  );
}
