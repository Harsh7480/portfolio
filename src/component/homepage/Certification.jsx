"use client";

import React, { useEffect, useRef, useState } from "react";
import { Award, CalendarDays } from "lucide-react";
import { DotPattern } from "../backgrounds/ShadcnBackgrounds";

/* ------------------------------------------------------------------ */
/*  DATA (newest first)                                                */
/* ------------------------------------------------------------------ */
const certifications = [
  {
    title: "Power BI Certification",
    issuer: "ICT Academy",
    logo: "/images/ict.jpg",
    date: "Jun 2024 – Jul 2024",
    year: 2024,
    accent: "#fb923c",
    summary:
      "Completed the Soft Skills and Data Analytics in Power BI training program, strengthening analytical abilities and professional communication.",
    chips: ["Power BI", "Data Analytics", "Communication"],
  },
  {
    title: "MERN Stack Developer Certification",
    issuer: "IKIGAI School of AI",
    logo: "/images/ikigai.jpeg",
    date: "Jul 2023 – Aug 2023",
    year: 2023,
    accent: "#22d3ee",
    summary:
      "Completed an 80-hour MERN Stack training program with hands-on frontend and backend development.",
    chips: ["80 hours", "Frontend", "Backend"],
  },
  {
    title: "Fullstack Developer",
    issuer: "Promosys Technologies Pvt. Ltd.",
    logo: "/images/promosys.png",
    date: "Jan 2022 – Jul 2022",
    year: 2022,
    accent: "#818cf8",
    summary:
      "Completed Full Stack Web Development in PHP training, with practical projects and real-world applications.",
    chips: ["PHP", "Full Stack", "Hands-on projects"],
  },
  {
    title: "C Programming",
    issuer: "Udemy",
    logo: "/images/udemy.png",
    date: "Jan 2020 – Mar 2020",
    year: 2020,
    accent: "#a78bfa",
    summary:
      "Completed JavaScript Algorithms and Data Structures Certification and built interactive web projects.",
    chips: ["Algorithms", "Data Structures", "Web projects"],
  },
];

/* ------------------------------------------------------------------ */
/*  HELPERS                                                            */
/* ------------------------------------------------------------------ */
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

function useInView(threshold = 0.15) {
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

/* Fade + slide in on scroll */
const Reveal = ({ children, delay = 0, className = "" }) => {
  const [ref, seen] = useInView();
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

/* Glow that follows the cursor (React Bits "SpotlightCard" style) */
const Spotlight = ({ children, className = "", glow = "rgba(129,140,248,0.2)", ...rest }) => {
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
        style={{ background: `radial-gradient(360px circle at var(--mx,50%) var(--my,50%), ${glow}, transparent 65%)` }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  CARD                                                               */
/* ------------------------------------------------------------------ */
const CertificationCard = ({ cert }) => (
  <Spotlight
    glow={`${cert.accent}33`}
    className="h-full rounded-3xl border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900/80 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
    style={{ backgroundImage: `radial-gradient(circle at 0% 0%, ${cert.accent}2e, transparent 55%)` }}
  >
    <div className="relative flex h-full flex-col gap-3 p-5">
      {/* Big faint year */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-4 -bottom-2 text-[5rem] leading-none font-bold tracking-tighter text-zinc-100 dark:text-white/[0.04]"
      >
        {cert.year}
      </span>

      {/* Top row: logo, title, issuer, date */}
      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border bg-white dark:bg-zinc-800"
            style={{ borderColor: `${cert.accent}66` }}
          >
            <img
              src={cert.logo}
              alt={`${cert.issuer} logo`}
              width={28}
              height={28}
              loading="lazy"
              className="h-7 w-7 object-contain"
            />
          </div>
          <div className="min-w-0">
            <h3 className="text-base sm:text-lg font-bold leading-snug tracking-tight text-zinc-950 dark:text-white">
              {cert.title}
            </h3>
            <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{cert.issuer}</p>
            <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-600 dark:text-zinc-300">
              <CalendarDays className="h-3 w-3" style={{ color: cert.accent }} aria-hidden="true" />
              {cert.date}
            </p>
          </div>
        </div>
        <Award className="mt-1 h-4 w-4 flex-shrink-0" style={{ color: cert.accent }} aria-hidden="true" />
      </div>

      {/* Summary */}
      <p className="relative text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{cert.summary}</p>

      {/* Skill chips */}
      <div className="relative mt-auto flex flex-wrap gap-1.5">
        {cert.chips.map((chip) => (
          <span
            key={chip}
            className="rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white/70 dark:bg-zinc-950/60 px-2.5 py-1 text-[11px] text-zinc-700 dark:text-zinc-300"
          >
            {chip}
          </span>
        ))}
      </div>
    </div>
  </Spotlight>
);

/* ------------------------------------------------------------------ */
/*  SECTION                                                            */
/* ------------------------------------------------------------------ */
const Certifications = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef(null);
  const reduced = usePrefersReducedMotion();

  const total = certifications.length;
  const years = certifications.map((c) => c.year);
  const range = `${Math.min(...years)} – ${Math.max(...years)}`;

  // Auto-advance on mobile, but not while the user is touching it
  // and not for people who prefer reduced motion.
  useEffect(() => {
    if (paused || reduced) return;
    const id = setInterval(() => setCurrentSlide((p) => (p === total - 1 ? 0 : p + 1)), 4500);
    return () => clearInterval(id);
  }, [paused, reduced, total]);

  const go = (dir) => setCurrentSlide((p) => (p + dir + total) % total);

  const onTouchStart = (e) => {
    setPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start !== null) {
      const diff = e.changedTouches[0].clientX - start;
      if (Math.abs(diff) > 40) go(diff < 0 ? 1 : -1);
    }
    setPaused(false);
  };

  return (
    <section id="certifications" className="relative overflow-hidden py-12 md:py-16">
      <DotPattern />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <Reveal className="mb-8 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400">
              <span className="opacity-70">//</span> credentials
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Certifications <span className="text-indigo-600 dark:text-indigo-400">&amp; training</span>
            </h2>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-bold tracking-tight tabular-nums text-zinc-950 dark:text-white">
              {String(total).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs leading-snug text-zinc-500 dark:text-zinc-400">
              credentials
              <br />
              {range}
            </span>
          </div>
        </Reveal>

        {/* Mobile slider */}
        <div className="md:hidden">
          <div
            className="overflow-hidden"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div
              className="flex items-stretch transition-transform duration-500 ease-in-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {certifications.map((cert, i) => (
                <div
                  key={cert.title}
                  aria-hidden={i !== currentSlide}
                  className="w-full flex-shrink-0 px-1"
                >
                  <CertificationCard cert={cert} />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex justify-center gap-2">
            {certifications.map((cert, i) => (
              <button
                key={cert.title}
                type="button"
                aria-label={`Show certification ${i + 1}: ${cert.title}`}
                aria-current={currentSlide === i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === i ? "w-6 bg-indigo-600 dark:bg-indigo-400" : "w-2 bg-zinc-300 dark:bg-zinc-700"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Desktop 2x2 grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-4">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 100} className="h-full">
              <CertificationCard cert={cert} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;