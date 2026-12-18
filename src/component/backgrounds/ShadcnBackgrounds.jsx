"use client";

import { useEffect, useId, useRef, useState } from "react";

const GRID_CELLS = [
  { x: 2, y: 1, delay: "0s" },
  { x: 5, y: 3, delay: "1.1s" },
  { x: 8, y: 2, delay: "2.3s" },
  { x: 11, y: 4, delay: "0.7s" },
  { x: 14, y: 1, delay: "1.9s" },
  { x: 17, y: 3, delay: "2.9s" },
  { x: 20, y: 2, delay: "0.4s" },
  { x: 4, y: 6, delay: "1.6s" },
  { x: 9, y: 5, delay: "2.5s" },
  { x: 13, y: 7, delay: "0.9s" },
  { x: 18, y: 6, delay: "2.1s" },
  { x: 22, y: 5, delay: "1.3s" },
];

const CELL_SIZE = 44;
const HOVER_RADIUS = 2.4;

export function AnimatedGridPattern({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const patternId = `shadcn-grid-${uid}`;
  const maskId = `shadcn-grid-mask-${uid}`;
  const gradId = `shadcn-grid-grad-${uid}`;
  const ref = useRef(null);
  const [hover, setHover] = useState({ col: -999, row: -999, active: false, px: 0, py: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      if (!inside) {
        setHover((prev) => (prev.active ? { col: -999, row: -999, active: false, px: 0, py: 0 } : prev));
        return;
      }
      const col = Math.floor(x / CELL_SIZE);
      const row = Math.floor(y / CELL_SIZE);
      setHover((prev) => {
        if (prev.active && prev.col === col && prev.row === row) return prev;
        return { col, row, active: true, px: x, py: y };
      });
    };

    const handleLeave = () => {
      setHover((prev) => (prev.active ? { col: -999, row: -999, active: false, px: 0, py: 0 } : prev));
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("blur", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("blur", handleLeave);
    };
  }, []);

  const hoverCells = [];
  if (hover.active) {
    const range = 3;
    for (let dy = -range; dy <= range; dy++) {
      for (let dx = -range; dx <= range; dx++) {
        const col = hover.col + dx;
        const row = hover.row + dy;
        if (col < 0 || row < 0) continue;
        const cx = col * CELL_SIZE + CELL_SIZE / 2;
        const cy = row * CELL_SIZE + CELL_SIZE / 2;
        const dist = Math.hypot(cx - hover.px, cy - hover.py) / CELL_SIZE;
        if (dist <= HOVER_RADIUS) {
          const intensity = 1 - dist / HOVER_RADIUS;
          hoverCells.push({ col, row, intensity });
        }
      }
    }
  }

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full fill-zinc-400/20 stroke-zinc-400/25 dark:fill-zinc-600/20 dark:stroke-zinc-800/70 ${className}`}
    >
      <defs>
        <pattern
          id={patternId}
          width="44"
          height="44"
          patternUnits="userSpaceOnUse"
        >
          <path d="M 44 0 L 0 0 0 44" fill="none" strokeWidth="1" />
        </pattern>
        <radialGradient id={gradId} cx="50%" cy="40%" r="65%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="70%" stopColor="white" stopOpacity="0.4" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="100%" height="100%" fill={`url(#${gradId})`} />
        </mask>
      </defs>

      <g mask={`url(#${maskId})`}>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
        {hoverCells.map((cell) => (
          <rect
            key={`h-${cell.col}-${cell.row}`}
            width="43"
            height="43"
            x={cell.col * CELL_SIZE + 1}
            y={cell.row * CELL_SIZE + 1}
            strokeWidth="0"
            className="fill-indigo-500 dark:fill-cyan-400"
            style={{ opacity: 0.06 + cell.intensity * 0.22, transition: "opacity 120ms ease-out" }}
          />
        ))}
        {GRID_CELLS.map((cell, idx) => (
          <rect
            key={idx}
            width="43"
            height="43"
            x={cell.x * 44 + 1}
            y={cell.y * 44 + 1}
            fill="currentColor"
            strokeWidth="0"
            className="text-indigo-500/30 dark:text-zinc-300/30 animate-cell-pulse"
            style={{ animationDelay: cell.delay }}
          />
        ))}
      </g>
    </svg>
  );
}

export function DotPattern({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const patternId = `shadcn-dot-${uid}`;
  const maskId = `shadcn-dot-mask-${uid}`;
  const gradId = `shadcn-dot-grad-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full text-zinc-400/45 dark:text-zinc-700/60 ${className}`}
    >
      <defs>
        <pattern
          id={patternId}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
          patternContentUnits="userSpaceOnUse"
        >
          <circle cx="1.5" cy="1.5" r="1.15" fill="currentColor" />
        </pattern>
        <radialGradient id={gradId} cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={maskId}>
          <rect width="100%" height="100%" fill={`url(#${gradId})`} />
        </mask>
      </defs>
      <rect
        width="100%"
        height="100%"
        fill={`url(#${patternId})`}
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}

export function Spotlight({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const filterId = `shadcn-spotlight-${uid}`;

  return (
    <svg
      aria-hidden="true"
      className={`pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[42rem] w-[72rem] opacity-65 dark:opacity-45 ${className}`}
      viewBox="0 0 1200 700"
      fill="none"
    >
      <g filter={`url(#${filterId})`}>
        <ellipse
          cx="600"
          cy="180"
          rx="420"
          ry="160"
          fill="#6366f1"
          fillOpacity="0.22"
        />
        <ellipse
          cx="720"
          cy="240"
          rx="280"
          ry="120"
          fill="#06b6d4"
          fillOpacity="0.16"
        />
      </g>
      <defs>
        <filter
          id={filterId}
          x="0"
          y="-100"
          width="1200"
          height="650"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="90" />
        </filter>
      </defs>
    </svg>
  );
}

export function RetroGrid({ className = "" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden opacity-55 dark:opacity-45 [perspective:220px] ${className}`}
    >
      <div className="absolute inset-0 [transform:rotateX(35deg)]">
        <div
          className="animate-retro-grid [background-repeat:repeat] [background-size:56px_56px] [height:300vh] [inset:0%_0px] [margin-left:-50%] [transform-origin:100%_0_0] [width:600vw] [background-image:linear-gradient(to_right,rgba(113,113,122,0.22)_1px,transparent_0),linear-gradient(to_bottom,rgba(113,113,122,0.22)_1px,transparent_0)] dark:[background-image:linear-gradient(to_right,rgba(255,255,255,0.12)_1px,transparent_0),linear-gradient(to_bottom,rgba(255,255,255,0.12)_1px,transparent_0)]"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-white/80 dark:from-zinc-950 dark:via-transparent dark:to-zinc-950/80" />
    </div>
  );
}

export function BackgroundBeams({ className = "" }) {
  const uid = useId().replace(/:/g, "");
  const grad1 = `beam1-${uid}`;
  const grad2 = `beam2-${uid}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        className="h-full w-full opacity-55 dark:opacity-45"
        viewBox="0 0 1440 680"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <linearGradient id={grad1} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
            <stop offset="45%" stopColor="#6366f1" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#06b6d4" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={grad2} x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-120 120 C 320 260, 620 40, 1020 210 C 1260 310, 1400 220, 1560 150"
          stroke={`url(#${grad1})`}
          strokeWidth="1.5"
        />
        <path
          d="M-120 340 C 280 180, 680 420, 1080 280 C 1300 200, 1440 310, 1560 260"
          stroke={`url(#${grad2})`}
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <path
          d="M-120 530 C 360 440, 760 610, 1140 460 C 1320 390, 1440 450, 1560 410"
          stroke={`url(#${grad1})`}
          strokeWidth="1.25"
        />
      </svg>
    </div>
  );
}
