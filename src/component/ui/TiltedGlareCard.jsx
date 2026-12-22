"use client";

import React, { useRef, useState } from "react";

/* React Bits-inspired 3D TiltedCard + GlareHover + Spotlight border glow */
export default function TiltedGlareCard({
  children,
  className = "",
  maxTilt = 6,
  scaleOnHover = 1.015,
  glareColor = "rgba(255, 255, 255, 0.24)",
  spotColor = "rgba(99, 102, 241, 0.26)",
}) {
  const cardRef = useRef(null);
  const [hovered, setHovered] = useState(false);

  const prefersReduced = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el || prefersReduced()) return;

    const r = el.getBoundingClientRect();
    const px = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const py = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);

    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    el.style.setProperty("--mx", `${(px * 100).toFixed(2)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(2)}%`);
    el.style.setProperty("--bx", `${e.clientX - r.left}px`);
    el.style.setProperty("--by", `${e.clientY - r.top}px`);
    el.style.transform = `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(${scaleOnHover}, ${scaleOnHover}, 1)`;
  };

  const handleEnter = (e) => {
    if (prefersReduced()) return;
    setHovered(true);
    handleMove(e);
  };

  const handleLeave = () => {
    setHovered(false);
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
  };

  return (
    <div
      ref={cardRef}
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
        transition: hovered
          ? "transform 120ms ease-out, box-shadow 250ms ease"
          : "transform 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 350ms ease",
      }}
      className={`group/tilt relative rounded-2xl p-px will-change-transform motion-reduce:transform-none motion-reduce:transition-none ${
        hovered ? "z-10 shadow-xl shadow-indigo-500/15 dark:shadow-indigo-500/20" : "shadow-sm"
      } ${className}`}
    >
      {/* Resting border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl bg-zinc-200 dark:bg-zinc-800"
      />

      {/* Cursor-tracked indigo spotlight border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at var(--bx, 50%) var(--by, 50%), ${spotColor}, rgba(34, 211, 238, 0.35) 38%, transparent 72%)`,
        }}
      />

      {/* Inner card content */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem-1px)] bg-white/95 dark:bg-[#111113]/95">
        {children}

        {/* GlareHover: soft cursor-following sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), ${glareColor}, transparent 62%)`,
          }}
        />

        {/* GlareHover: diagonal glass streak sweep on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-[calc(1rem-1px)]"
        >
          <span
            className="block h-full w-full -translate-x-[135%] skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover/tilt:translate-x-[135%] motion-reduce:hidden"
          />
        </div>
      </div>
    </div>
  );
}
