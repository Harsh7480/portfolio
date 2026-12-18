"use client";

import React, { useEffect, useRef, useState } from "react";
import { GraduationCap, School, BookOpen, Check } from "lucide-react";
import { DotPattern } from "../backgrounds/ShadcnBackgrounds";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */
const educationData = [
  {
    degree: "Bachelor of Technology",
    branch: "Computer Science & Engineering",
    college: "Babu Banarasi Das University (BBDU), Lucknow",
    short: "BBDU, Lucknow",
    icon: GraduationCap,
    date: "2021 – 2025",
    status: "Graduated",
    percentage: 81.34,
    classOf: "Class of 2025",
    coursework: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "OOPs", "Software Engineering"],
    note: { before: "Built major projects including a ", bold: "Hospital OPD System (MERN)", after: "." },
  },
  {
    degree: "Intermediate (11th & 12th)",
    branch: "Science – PCM",
    college: "Jeevandeep Public School, Varanasi",
    short: "Jeevandeep Public School, Varanasi",
    icon: School,
    date: "2019 – 2021",
    status: "Completed",
    percentage: 81.4,
    classOf: "Class of 2021",
    coursework: ["Physics", "Chemistry", "Mathematics"],
    note: { before: "Built strong ", bold: "analytical & problem-solving", after: " skills." },
  },
  {
    degree: "High School (9th & 10th)",
    branch: "General",
    college: "Harmony International School, Bihar",
    short: "Harmony International School, Bihar",
    icon: BookOpen,
    date: "2017 – 2019",
    status: "Completed",
    percentage: 68.4,
    classOf: "Class of 2019",
    coursework: [],
    note: { before: "Actively participated in ", bold: "technical activities", after: "." },
  },
];

const certifications = [
  { title: "Full Stack Development", org: "Promosys Academy", year: "2023" },
  { title: "MERN Stack Development", org: "IKIGAI Academy", year: "2024" },
  { title: "Data Analytics in Power BI", org: "ICT Academy", year: "2025" },
];

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */
const decimalsOf = (n) => (String(n).split(".")[1] || "").length;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

/* ------------------------------------------------------------------ */
/*  EFFECT PRIMITIVES  (React Bits style, no extra dependencies)       */
/* ------------------------------------------------------------------ */

/* AnimatedContent */
const Reveal = ({ children, delay = 0, className = "" }) => {
  const [ref, seen] = useInView(0.12);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none ${
        seen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
};

/* SpotlightCard */
const Spotlight = ({ children, className = "", color = "rgba(129,140,248,0.16)", ...rest }) => {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onMouseMove={onMove} className={`group relative overflow-hidden ${className}`} {...rest}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `radial-gradient(420px circle at var(--mx,50%) var(--my,50%), ${color}, transparent 60%)` }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

/* CountUp */
const CountUp = ({ to, decimals = 0, duration = 1600 }) => {
  const [ref, seen] = useInView(0.3);
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(to);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      setVal(to * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);

  return <span ref={ref}>{val.toFixed(decimals)}</span>;
};

/* BlurText */
const BlurText = ({ text, delay = 90, className = "", wordClassName = "", wordStyle = {} }) => {
  const [ref, seen] = useInView(0.3);
  return (
    <span ref={ref} className={className}>
      {/* Real text for screen readers; the animated words below are decorative */}
      <span className="sr-only">{text}</span>
      {text.split(" ").map((w, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{ transitionDelay: `${i * delay}ms`, ...wordStyle }}
          className={`inline-block mr-[0.25em] last:mr-0 transition-all duration-700 motion-reduce:transition-none ${
            seen ? "opacity-100 blur-0 translate-y-0" : "opacity-0 blur-md translate-y-3"
          } ${wordClassName}`}
        >
          {w}
        </span>
      ))}
    </span>
  );
};

/* GradientText (animated) */
const GradientText = ({ children, from, to, className = "" }) => (
  <span
    className={`edu-gradient bg-clip-text text-transparent ${className}`}
    style={{ backgroundImage: `linear-gradient(90deg, ${from}, ${to}, ${from})` }}
  >
    {children}
  </span>
);

/* ------------------------------------------------------------------ */
/*  SCORE RING                                                         */
/* ------------------------------------------------------------------ */
const ScoreRing = ({ score }) => {
  const [ref, seen] = useInView(0.3);
  const reduced = usePrefersReducedMotion();
  const R = 140;
  const C = 2 * Math.PI * R;
  return (
    <div ref={ref} className="relative w-36 h-36 sm:w-40 sm:h-40">
      <svg viewBox="0 0 320 320" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id="eduRing" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#93a8ff" />
            <stop offset="100%" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r={R} fill="none" strokeWidth="22" className="stroke-zinc-200 dark:stroke-white/[0.06]" />
        <circle
          cx="160"
          cy="160"
          r={R}
          fill="none"
          stroke="url(#eduRing)"
          strokeWidth="22"
          strokeLinecap="round"
          strokeDasharray={C}
          strokeDashoffset={seen ? C * (1 - score / 100) : C}
          transform="rotate(-90 160 160)"
          style={{ transition: reduced ? "none" : "stroke-dashoffset 1.6s cubic-bezier(.22,1,.36,1)" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
          <CountUp key={score} to={score} decimals={decimalsOf(score)} />
          <span className="text-sm sm:text-base font-semibold text-zinc-400">%</span>
        </div>
        <div className="mt-0.5 text-[10px] font-mono tracking-[0.25em] text-zinc-500 dark:text-zinc-400">SCORE</div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  MAIN                                                               */
/* ------------------------------------------------------------------ */
const Education = () => {
  const [active, setActive] = useState(0);
  const edu = educationData[active];
  const Icon = edu.icon;

  // Arrow-key navigation for the tab list (roving tabindex)
  const onTabListKeyDown = (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const dir = e.key === "ArrowDown" ? 1 : -1;
    const next = (active + dir + educationData.length) % educationData.length;
    setActive(next);
    document.getElementById(`edu-tab-${next}`)?.focus();
  };

  return (
    <section
      id="education"
      className="relative overflow-hidden py-14 border-b border-zinc-200/70 dark:border-zinc-800/70"
    >
      <style>{`
        @keyframes eduShift { to { background-position: 200% 0; } }
        @keyframes eduIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
        .edu-gradient { background-size: 200% 100%; animation: eduShift 6s linear infinite; }
        .edu-swap { animation: eduIn .5s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .edu-gradient, .edu-swap { animation: none; } }
      `}</style>

      <DotPattern />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Heading */}
        <Reveal className="mb-8">
          <p className="font-mono text-sm text-indigo-500 dark:text-indigo-400">
            <span className="opacity-70">//</span> education
          </p>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            <BlurText text="Academic" className="mr-[0.25em]" />
            <BlurText
              text="Background"
              delay={140}
              wordClassName="edu-gradient bg-clip-text text-transparent pb-1"
              wordStyle={{ backgroundImage: "linear-gradient(90deg, #818cf8, #22d3ee, #818cf8)" }}
            />
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,9fr)] gap-5 items-stretch">
          {/* ---------------- LEFT ---------------- */}
          <div className="space-y-2.5">
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Education history"
              onKeyDown={onTabListKeyDown}
              className="space-y-2.5"
            >
              {educationData.map((item, i) => {
                const on = active === i;
                return (
                  <Reveal key={item.degree} delay={i * 110}>
                    <Spotlight
                      id={`edu-tab-${i}`}
                      role="tab"
                      aria-selected={on}
                      aria-controls="edu-panel"
                      tabIndex={on ? 0 : -1}
                      onClick={() => setActive(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setActive(i);
                        }
                      }}
                      className={`cursor-pointer rounded-2xl border px-4 py-2.5 outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                        on
                          ? "border-indigo-400/70 bg-indigo-50 dark:bg-[#161826] shadow-[0_0_0_4px_rgba(99,102,241,0.12),0_0_30px_rgba(99,102,241,0.18)]"
                          : "border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#10111a] hover:border-zinc-300 dark:hover:border-white/20"
                      }`}
                    >
                      <span className={`font-mono text-xs ${on ? "text-indigo-500 dark:text-indigo-300" : "text-zinc-500 dark:text-zinc-400"}`}>
                        {item.date}
                      </span>
                      <div className="mt-0.5 flex items-baseline justify-between gap-3">
                        <h3 className="text-base font-semibold text-zinc-950 dark:text-white leading-snug">{item.degree}</h3>
                        <span className="font-mono text-sm text-zinc-700 dark:text-zinc-200 shrink-0">{item.percentage}%</span>
                      </div>
                      <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.short}</p>
                    </Spotlight>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={380}>
              <Spotlight
                color="rgba(52,211,153,0.10)"
                className="rounded-2xl border border-zinc-200 dark:border-white/10 bg-white/80 dark:bg-[#10111a] px-4 py-3"
              >
                <h4 className="font-mono text-xs tracking-[0.2em] text-zinc-500 dark:text-zinc-400">CERTIFICATIONS</h4>
                <ul className="mt-2.5 space-y-2">
                  {certifications.map((c) => (
                    <li key={c.title} className="flex items-start gap-3">
                      <Check className="w-4 h-4 mt-0.5 text-emerald-500 dark:text-emerald-400 shrink-0" strokeWidth={2.5} />
                      <div>
                        <p className="text-sm font-semibold text-zinc-950 dark:text-white leading-tight">{c.title}</p>
                        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                          {c.org} · {c.year}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Spotlight>
            </Reveal>
          </div>

          {/* ---------------- RIGHT SPOTLIGHT PANEL ---------------- */}
          <Reveal delay={150} className="h-full">
            <Spotlight
              color="rgba(99,102,241,0.18)"
              className="h-full rounded-[2rem] border border-zinc-200 dark:border-white/10 bg-white/85 dark:bg-[#0d0e17] bg-[radial-gradient(ellipse_at_85%_10%,rgba(99,102,241,0.18),transparent_55%),radial-gradient(ellipse_at_0%_100%,rgba(20,184,166,0.12),transparent_55%)]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40 dark:opacity-60 [background-image:radial-gradient(rgba(113,113,122,0.35)_1px,transparent_1px)] [background-size:28px_28px]"
              />
              <div
                key={active}
                id="edu-panel"
                role="tabpanel"
                aria-labelledby={`edu-tab-${active}`}
                className="edu-swap relative flex h-full flex-col lg:flex-row lg:items-center gap-5 p-5 sm:p-6"
              >
                {/* main */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {edu.status}
                    </span>
                    <span className="rounded-full border border-zinc-300 dark:border-white/10 px-3 py-0.5 font-mono text-xs text-zinc-700 dark:text-zinc-200">
                      {edu.date}
                    </span>
                  </div>

                  <h3 className="mt-4 max-w-sm text-2xl sm:text-3xl font-bold leading-[1.1] tracking-tight text-zinc-950 dark:text-white">
                    {edu.degree}
                  </h3>
                  <GradientText from="#818cf8" to="#22d3ee" className="mt-1.5 block text-base font-medium">
                    {edu.branch}
                  </GradientText>

                  <div className="mt-4 flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-zinc-200 dark:border-white/10 bg-zinc-100 dark:bg-white/[0.04] text-indigo-500 dark:text-indigo-300">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-sm sm:text-base text-zinc-800 dark:text-zinc-100">{edu.college}</span>
                  </div>

                  {edu.coursework.length > 0 && (
                    <>
                      <h5 className="mt-4 font-mono text-xs tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
                        {active === 0 ? "RELEVANT COURSEWORK" : "CORE SUBJECTS"}
                      </h5>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {edu.coursework.map((c) => (
                          <span
                            key={c}
                            className="rounded-lg border border-zinc-200 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] px-2.5 py-1 text-xs sm:text-[13px] text-zinc-800 dark:text-zinc-100 transition-colors hover:border-indigo-400/60 hover:bg-indigo-500/10"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    </>
                  )}

                  <p className="mt-4 border-t border-zinc-200 dark:border-white/10 pt-3 text-sm text-zinc-500 dark:text-zinc-400">
                    {edu.note.before}
                    <b className="font-semibold text-zinc-950 dark:text-white">{edu.note.bold}</b>
                    {edu.note.after}
                  </p>
                </div>

                {/* ring */}
                <div className="flex flex-col items-center justify-center shrink-0">
                  <ScoreRing score={edu.percentage} />
                  <p className="mt-3 font-mono text-xs tracking-wide text-zinc-600 dark:text-zinc-300">{edu.classOf}</p>
                </div>
              </div>
            </Spotlight>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Education;