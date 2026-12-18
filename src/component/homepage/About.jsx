"use client";

import React, { useRef } from "react";
import { Code2, Database, Rocket, FileText, Download, ArrowUpRight } from "lucide-react";
import { DotPattern } from "../backgrounds/ShadcnBackgrounds";
import SpotlightCard from "../ui/SpotlightCard";

const RESUME_URL = "/Harsh_Jaiswal.pdf";

const skills = [
  {
    icon: Code2,
    title: "Frontend Architecture",
    text: "Component-driven UIs with React, Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    icon: Database,
    title: "APIs & Data",
    text: "RESTful backends with Node.js, Express, MongoDB, and SQL.",
  },
  {
    icon: Rocket,
    title: "Deployment",
    text: "Took 3-4 projects live in production at Mobrilz on Ubuntu with PM2, Nginx, Git and SSH.",
  },
];

const projects = ["Collegecue", "Hospital OPD System", "Gemini Clone"];

/* Gentle 3D tilt on hover (React Bits "TiltedCard" style) */
const TiltCard = ({ children, className = "" }) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      className={`transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
};

const cardBase =
  "rounded-3xl bg-white/85 dark:bg-zinc-900/70 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors";

const About = () => {
  return (
    <section className="relative overflow-hidden py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <DotPattern />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="inline-block text-sm font-mono text-indigo-600 dark:text-indigo-400">
            {"// about_me"}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white">
            Clean code,{" "}
            <span className="text-indigo-600 dark:text-indigo-400">clear communication.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* ───────── Left: Resume card ───────── */}
          <TiltCard className="lg:col-span-5">
            <div className="relative h-full rounded-3xl bg-zinc-50/90 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 p-4 sm:p-5 flex flex-col gap-4">
              {/* <span className="absolute -top-3 right-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs font-semibold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                Open to work
              </span> */}

              {/* File bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-300 min-w-0">
                  <FileText className="w-4 h-4 text-indigo-500 dark:text-indigo-300 flex-shrink-0" />
                  <span className="truncate">Harsh_Jaiswal.pdf</span>
                </div>
                <span className="px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 text-[10px] font-mono text-zinc-700 dark:text-zinc-300">
                  PDF
                </span>
              </div>

              {/* Resume preview */}
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open resume PDF"
                className="group relative flex-1 min-h-[360px] sm:min-h-[420px] lg:min-h-0 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white block"
              >
                {/* Mobile fallback */}
                <img
                  src="/images/resume-preview.png"
                  alt="Preview of Harsh Jaiswal's resume"
                  className="absolute inset-0 w-full h-full object-cover object-top md:hidden"
                />

                {/* Desktop: live PDF */}
                <iframe
                  src={`${RESUME_URL}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                  title="Harsh Jaiswal resume"
                  className="hidden md:block absolute inset-0 w-full h-full origin-top-left scale-[1.08] pointer-events-none bg-white"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white to-transparent" />
              </a>

              {/* Actions */}
              <div className="flex gap-3">
                <a
                  href={RESUME_URL}
                  download
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 text-white dark:bg-indigo-400 dark:text-zinc-950 text-sm font-semibold hover:bg-indigo-500 dark:hover:bg-indigo-300 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  Preview
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </TiltCard>

          {/* ───────── Right: Content ───────── */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Background */}
            <div className={`${cardBase} p-6 sm:p-8`}>
              <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-400 mb-4">
                Background
              </h3>

              <p className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-zinc-950 dark:text-white">
                I&apos;m Harsh, a Software Developer building{" "}
                <span className="text-indigo-600 dark:text-indigo-400">
                  clean, responsive and reliable
                </span>{" "}
                web applications.
              </p>

              <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Hands-on with the{" "}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">MERN stack</span> and{" "}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">Next.js</span>, plus
                training in Data Analytics (Power BI) and Soft Skills, so engineering and clear
                communication go together.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs text-zinc-500 dark:text-zinc-400 mr-1">Built:</span>
                {projects.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs text-zinc-700 dark:text-zinc-300"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>

            {/* Skill cards with spotlight */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {skills.map(({ icon: Icon, title, text }) => (
                <SpotlightCard key={title} className={`${cardBase} p-5`}>
                  <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-indigo-600 dark:text-indigo-300 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-semibold text-zinc-950 dark:text-white text-base mb-1.5">
                    {title}
                  </h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{text}</p>
                </SpotlightCard>
              ))}
            </div>

            {/* Status strip */}
            <div className="rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 px-5 py-4 flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                Currently working at{" "}
                <span className="font-semibold text-zinc-900 dark:text-white">Mobrilz Pvt. Ltd.</span>{" "}
                and open to impactful collaborations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
