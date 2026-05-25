"use client";

import React from "react";

interface RocketLogoProps {
  className?: string;
}

export default function RocketLogo({ className = "w-8 h-8" }: RocketLogoProps) {
  return (
    <svg
      className={`${className} filter drop-shadow-[0_0_8px_rgba(6,182,212,0.4)] dark:drop-shadow-[0_0_12px_rgba(6,182,212,0.6)] group-hover:scale-110 group-hover:rotate-12 transition-all duration-300 shrink-0`}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="rocket-logo-gradient" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7c3aed" />   {/* Brand Purple */}
          <stop offset="50%" stopColor="#06b6d4" />  {/* Brand Cyan */}
          <stop offset="100%" stopColor="#10b981" /> {/* Brand Green */}
        </linearGradient>
      </defs>
      
      {/* Rocket Main Body */}
      <path
        d="M16 3C16 3 23 8 23 15C23 18.5 21 21.5 19 23L16 26L13 23C11 21.5 9 18.5 9 15C9 8 16 3 16 3Z"
        fill="url(#rocket-logo-gradient)"
      />
      
      {/* Left Wing Fin */}
      <path d="M12 24L7 28L8 23L12 24Z" fill="#7c3aed" />
      
      {/* Right Wing Fin */}
      <path d="M20 24L25 28L24 23L20 24Z" fill="#06b6d4" />
      
      {/* Hot Exhaust Fire */}
      <path d="M14 26.5C14 26.5 14.5 30.5 16 30.5C17.5 30.5 18 26.5 18 26.5H14Z" fill="#10b981" />
      
      {/* Glass Porthole Window */}
      <circle cx="16" cy="13.5" r="3" fill="#ffffff" />
      <circle cx="16" cy="13.5" r="1.5" fill="#e2e8f0" />
    </svg>
  );
}
