import { useId } from "react";

export function HeroSvgBackground() {
  const uid = useId().replace(/:/g, "");
  const gridId = `hero-grid-${uid}`;
  const dotId = `hero-dots-${uid}`;
  const maskId = `hero-mask-${uid}`;
  const grad1Id = `hero-grad1-${uid}`;
  const grad2Id = `hero-grad2-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      {/* Aurora Ambient Blooms */}
      <div className="absolute -top-40 -left-24 h-[30rem] w-[30rem] rounded-full bg-indigo-500/20 dark:bg-indigo-600/20 blur-3xl animate-float-slow" />
      <div className="absolute top-16 -right-32 h-[32rem] w-[32rem] rounded-full bg-cyan-400/20 dark:bg-cyan-500/15 blur-3xl animate-float-reverse" />
      <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-violet-400/15 dark:bg-purple-600/15 blur-3xl" />

      {/* Architectural SVG Grid + Dot Matrix with Radial Fade */}
      <svg
        className="absolute inset-0 h-full w-full text-slate-400/30 dark:text-slate-600/30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={gridId}
            width="52"
            height="52"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 52 0 L 0 0 0 52"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
            />
          </pattern>
          <pattern
            id={dotId}
            width="26"
            height="26"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="currentColor" opacity="0.55" />
          </pattern>
          <radialGradient id={grad1Id} cx="50%" cy="38%" r="65%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="70%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={maskId}>
            <rect width="100%" height="100%" fill={`url(#${grad1Id})`} />
          </mask>
        </defs>

        <g mask={`url(#${maskId})`}>
          <rect width="100%" height="100%" fill={`url(#${gridId})`} />
          <rect width="100%" height="100%" fill={`url(#${dotId})`} />
        </g>
      </svg>

      {/* Flowing Bezier Wave Lines & Orbital Accents */}
      <svg
        className="absolute inset-x-0 top-0 h-full w-full opacity-65 dark:opacity-55"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={grad2Id} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="30%" stopColor="#4f46e5" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#8b5cf6" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M-80 560 C 260 410, 540 650, 880 480 C 1150 345, 1340 460, 1520 360"
          stroke={`url(#${grad2Id})`}
          strokeWidth="2"
        />
        <path
          d="M-80 600 C 310 470, 590 680, 940 520 C 1200 400, 1360 490, 1520 410"
          stroke={`url(#${grad2Id})`}
          strokeWidth="1.5"
          className="animate-dash-flow"
        />
        <circle
          cx="1120"
          cy="260"
          r="210"
          stroke={`url(#${grad2Id})`}
          strokeWidth="1"
          strokeDasharray="6 10"
          opacity="0.4"
        />
        <circle cx="190" cy="210" r="3" fill="#06b6d4" opacity="0.55" />
        <circle cx="340" cy="140" r="2.5" fill="#6366f1" opacity="0.55" />
        <circle cx="1260" cy="540" r="3" fill="#8b5cf6" opacity="0.55" />
      </svg>
    </div>
  );
}

export function SectionContourSvg() {
  const uid = useId().replace(/:/g, "");
  const strokeGrad = `contour-grad-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      <svg
        className="h-full w-full opacity-45 dark:opacity-30"
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id={strokeGrad} x1="0" y1="0" x2="1440" y2="600" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <path
          d="M-100 110 Q 320 10, 720 130 T 1540 90"
          stroke={`url(#${strokeGrad})`}
          strokeWidth="1.5"
        />
        <path
          d="M-100 220 Q 360 120, 740 240 T 1540 200"
          stroke={`url(#${strokeGrad})`}
          strokeWidth="1.25"
          className="animate-dash-flow"
        />
        <path
          d="M-100 350 Q 400 250, 760 370 T 1540 310"
          stroke={`url(#${strokeGrad})`}
          strokeWidth="1"
        />
        <path
          d="M-100 480 Q 380 390, 780 500 T 1540 440"
          stroke={`url(#${strokeGrad})`}
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

export function HexCircuitSvg() {
  const uid = useId().replace(/:/g, "");
  const hexId = `hex-pattern-${uid}`;
  const maskId = `hex-mask-${uid}`;
  const radId = `hex-rad-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      <div className="absolute top-1/4 -left-24 h-72 w-72 rounded-full bg-indigo-500/10 dark:bg-indigo-500/15 blur-3xl animate-float-slow" />
      <div className="absolute bottom-10 -right-24 h-80 w-80 rounded-full bg-cyan-500/10 dark:bg-cyan-500/10 blur-3xl animate-float-reverse" />
      <svg
        className="h-full w-full text-indigo-400/25 dark:text-indigo-400/20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={hexId}
            width="56"
            height="97"
            patternUnits="userSpaceOnUse"
            patternTransform="scale(0.9)"
          >
            <path
              d="M28 66L0 50L0 16L28 0L56 16L56 50L28 66L28 100"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.9"
            />
            <path
              d="M28 0L28 34L0 50L0 84L28 100L56 84L56 50L28 34"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              opacity="0.5"
            />
            <circle cx="28" cy="34" r="1.8" fill="currentColor" opacity="0.65" />
          </pattern>
          <radialGradient id={radId} cx="50%" cy="50%" r="58%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id={maskId}>
            <rect width="100%" height="100%" fill={`url(#${radId})`} />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#${hexId})`}
          mask={`url(#${maskId})`}
        />
      </svg>
    </div>
  );
}

export function OrbitalMeshSvg() {
  const uid = useId().replace(/:/g, "");
  const gradId = `orbital-grad-${uid}`;
  const dotId = `orbital-dots-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden -z-10"
    >
      <div className="absolute -top-20 left-1/4 h-80 w-80 rounded-full bg-indigo-500/15 dark:bg-indigo-600/15 blur-3xl animate-float-slow" />
      <div className="absolute -bottom-24 right-1/4 h-80 w-80 rounded-full bg-cyan-500/15 dark:bg-cyan-600/15 blur-3xl animate-float-reverse" />
      <svg
        className="h-full w-full text-slate-400/25 dark:text-slate-600/25"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={dotId}
            width="32"
            height="32"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1" fill="currentColor" />
          </pattern>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.22" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${dotId})`} opacity="0.6" />
        <g transform="translate(720 350)">
          <circle
            r="260"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1.2"
            strokeDasharray="10 10"
          />
          <circle
            r="390"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="1"
          />
          <circle
            r="520"
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth="0.8"
            strokeDasharray="6 14"
          />
        </g>
      </svg>
    </div>
  );
}
