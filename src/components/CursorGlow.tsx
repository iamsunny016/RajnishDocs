"use client";

import React, { useEffect, useRef } from "react";

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const posRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    // Only enable on non-touch desktop devices
    if (window.matchMedia("(hover: none)").matches) return;

    const el = glowRef.current;
    if (!el) return;

    const onMouseMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => {
          if (el) {
            el.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0) translate(-50%, -50%)`;
            el.style.opacity = "1";
          }
          rafRef.current = 0;
        });
      }
    };

    const onMouseLeave = () => {
      if (el) el.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="hidden md:block pointer-events-none"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "400px",
        height: "400px",
        borderRadius: "50%",
        background: "radial-gradient(circle, var(--glow-color) 0%, transparent 70%)",
        transform: "translate3d(-1000px, -1000px, 0) translate(-50%, -50%)",
        opacity: 0,
        zIndex: 9999,
        willChange: "transform",
        transition: "opacity 0.3s ease",
      }}
    />
  );
}
