"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Award, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { DotPattern } from "../backgrounds/ShadcnBackgrounds";
import Antigravity from "../backgrounds/Antigravity";
import TiltedGlareCard from "../ui/TiltedGlareCard";

// Toggle to true to show the convocation & degree gallery below the B.Tech panel
const SHOW_EDUCATION_MEDIA = false;

const educationData = [
  {
    file: "btech.ts",
    degree: "Bachelor of Technology",
    branch: "Computer Science & Engineering",
    college: "Babu Banarasi Das University (BBDU), Lucknow",
    short: "BBDU, Lucknow",
    date: "2021 – 2025",
    status: "Graduated",
    honors: "First Division With Hons",
    percentage: 81.34,
    coursework: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "OOPs", "Software Engineering"],
    note: { before: "Built major projects including a ", bold: "Hospital OPD System (MERN)", after: "." },
    media: [
      {
        src: "/images/Educationbg.jpeg",
        alt: "BBDU B.Tech Convocation Ceremony 2025 degree, marksheet, and photos",
        file: "convocation_2025.jpeg",
        label: "Convocation ’25",
        title: "Convocation Ceremony 2025",
        subtitle: "BBDU, Lucknow · Class of 2025",
        aspect: "aspect-[1184/833]",
      },
      {
        src: "/images/btech-degree.jpg",
        alt: "Babu Banarasi Das University B.Tech Computer Science & Engineering degree certificate for Harsh Jaiswal",
        file: "btech_degree.jpg",
        label: "Degree Certificate",
        title: "B.Tech Degree Certificate",
        subtitle: "First Division With Hons · 08 Nov 2025",
        aspect: "aspect-[1413/2000]",
      },
    ],
  },
  {
    file: "intermediate.ts",
    degree: "Intermediate (11th & 12th)",
    branch: "Science – PCM",
    college: "Jeevandeep Public School, Varanasi",
    short: "Jeevandeep Public School, Varanasi",
    date: "2019 – 2021",
    status: "Completed",
    percentage: 81.4,
    coursework: ["Physics", "Chemistry", "Mathematics"],
    note: { before: "Built strong ", bold: "analytical & problem-solving", after: " skills." },
  },
  {
    file: "highschool.ts",
    degree: "High School (9th & 10th)",
    branch: "General",
    college: "Harmony International School, Bihar",
    short: "Harmony International School, Bihar",
    date: "2017 – 2019",
    status: "Completed",
    percentage: 68.4,
    coursework: [],
    note: { before: "Actively participated in ", bold: "technical activities", after: "." },
  },
];

export default function Education() {
  const [active, setActive] = useState(0);
  const [previewIndex, setPreviewIndex] = useState(null);
  const closeBtnRef = useRef(null);
  const triggerRef = useRef(null);

  const activeMedia = SHOW_EDUCATION_MEDIA ? (educationData[active].media ?? []) : [];
  const preview = previewIndex !== null ? activeMedia[previewIndex] ?? null : null;

  useEffect(() => {
    if (previewIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") {
        setPreviewIndex(null);
      } else if (activeMedia.length > 1 && e.key === "ArrowRight") {
        setPreviewIndex((i) => (i + 1) % activeMedia.length);
      } else if (activeMedia.length > 1 && e.key === "ArrowLeft") {
        setPreviewIndex((i) => (i - 1 + activeMedia.length) % activeMedia.length);
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      triggerRef.current?.focus();
    };
  }, [previewIndex, activeMedia.length]);

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + educationData.length) % educationData.length;
    setActive(next);
    setPreviewIndex(null);
    document.getElementById(`edu-tab-${next}`)?.focus();
  };

  return (
    <section id="education" className="relative overflow-hidden py-14 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <style>{`
        @keyframes eduIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes eduFade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes eduPop { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: scale(1); } }
        .edu-swap { animation: eduIn .35s ease-out both; }
        .edu-backdrop { animation: eduFade .2s ease-out both; }
        .edu-modal { animation: eduPop .25s cubic-bezier(.22,1,.36,1) both; }
        @media (prefers-reduced-motion: reduce) { .edu-swap, .edu-backdrop, .edu-modal { animation: none; } }
      `}</style>

      <DotPattern />

      <div className="relative max-w-6xl mx-auto px-6">
        <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400">{"// education"}</p>
        <h2 className="mt-2 mb-8 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
          Academic Background<span className="text-indigo-500">_</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[320px_minmax(0,1fr)] gap-4">
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Education history"
            onKeyDown={onKeyDown}
            className="flex flex-col gap-2.5"
          >
            {educationData.map((item, i) => {
              const on = active === i;
              return (
                <button
                  key={item.file}
                  type="button"
                  role="tab"
                  id={`edu-tab-${i}`}
                  aria-selected={on}
                  aria-controls={`edu-panel-${i}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`flex-1 rounded-2xl border px-4 py-3 text-left font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${on
                    ? "border-indigo-500 bg-indigo-50 dark:bg-zinc-900"
                    : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-[#111113] dark:hover:border-zinc-700"
                    }`}
                >
                  <span className="block text-xs text-indigo-600 dark:text-indigo-300">{item.date}</span>
                  <span className="mt-1 flex justify-between gap-3 text-sm font-semibold text-zinc-950 dark:text-white">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      {item.honors && (
                        <span className="inline-flex shrink-0" title={item.honors}>
                          <Award
                            className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-300"
                            aria-hidden="true"
                          />
                        </span>
                      )}
                      <span>{item.degree}</span>
                    </span>
                    <span className="shrink-0">{item.percentage}%</span>
                  </span>
                  <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">{item.short}</span>
                </button>
              );
            })}
          </div>

          {/* Panels share one grid cell, so the height stays the same when switching */}
          <div className="relative grid overflow-hidden rounded-2xl border border-zinc-200 bg-white/90 dark:border-zinc-800 dark:bg-[#111113]/90">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
              <Antigravity
                count={700}
                magnetRadius={10}
                ringRadius={7}
                particleSize={1.6}
                ambient={0.35}
                opacity={0.9}
                colorMode="conic"
                colors={["#6366f1", "#22d3ee", "#a78bfa"]}
              />
            </div>

            {educationData.map((edu, i) => (
              <div
                key={edu.file}
                role="tabpanel"
                id={`edu-panel-${i}`}
                aria-labelledby={`edu-tab-${i}`}
                aria-hidden={active !== i}
                className={`relative col-start-1 row-start-1 flex flex-col gap-5 p-6 sm:flex-row sm:justify-between ${active === i ? "edu-swap" : "invisible"
                  }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs text-indigo-600 dark:text-indigo-400">{`// ${edu.file}`}</p>
                  <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
                    <span className="rounded-lg border border-emerald-500/40 px-2.5 py-1 text-emerald-700 dark:text-emerald-400">
                      {edu.status}
                    </span>
                    <span className="rounded-lg border border-zinc-200 px-2.5 py-1 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
                      {edu.date}
                    </span>
                    {edu.honors && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-500/40 bg-indigo-50/70 px-2.5 py-1 text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.honors}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-2xl font-bold tracking-tight text-zinc-950 dark:text-white">{edu.degree}</h3>
                  <p className="mt-1 text-base text-indigo-600 dark:text-indigo-400">{edu.branch}</p>
                  <p className="mt-2 font-mono text-xs text-zinc-500 dark:text-zinc-400">{edu.college}</p>

                  {edu.coursework.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {edu.coursework.map((course) => (
                        <li
                          key={course}
                          className="rounded-lg border border-zinc-200 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                        >
                          {course}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className="mt-4 border-t border-zinc-200 pt-3 text-sm text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                    {edu.note.before}
                    <b className="font-semibold text-zinc-950 dark:text-white">{edu.note.bold}</b>
                    {edu.note.after}
                  </p>
                </div>

                <div className="shrink-0 font-mono sm:self-start sm:text-right">
                  <p className="text-3xl font-semibold text-zinc-950 dark:text-white">{edu.percentage}%</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">score</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {activeMedia.length > 0 && (
          <div
            key={educationData[active].file}
            className="edu-swap mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
          >
            {activeMedia.map((item, idx) => (
              <TiltedGlareCard
                key={item.src}
                maxTilt={idx === 0 ? 4.5 : 6.5}
                scaleOnHover={1}
                spotColor="rgba(99, 102, 241, 0.75)"
                glareColor="rgba(255, 255, 255, 0.22)"
                className="h-full"
              >
                <figure className="flex h-full flex-col">
                  <button
                    type="button"
                    onClick={(e) => {
                      triggerRef.current = e.currentTarget;
                      setPreviewIndex(idx);
                    }}
                    aria-label={`View ${item.title} full size`}
                    className="group relative block w-full overflow-hidden bg-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-indigo-400 dark:bg-zinc-950"
                  >
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="lazy"
                      className={`block w-full ${item.aspect} object-contain`}
                    />
                  </button>

                  <figcaption className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-200 px-4 py-3 dark:border-zinc-800">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-zinc-950 dark:text-white">{item.title}</p>
                      <p className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{item.subtitle}</p>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        triggerRef.current = e.currentTarget;
                        setPreviewIndex(idx);
                      }}
                      aria-label={`Expand ${item.title}`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-800 transition-colors hover:border-indigo-500/60 hover:bg-indigo-50 hover:text-indigo-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-400/60 dark:hover:bg-indigo-500/10 dark:hover:text-indigo-300"
                    >
                      <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">View</span>
                    </button>
                  </figcaption>
                </figure>
              </TiltedGlareCard>
            ))}
          </div>
        )}
      </div>

      {preview &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="edu-lightbox-title"
            onClick={() => setPreviewIndex(null)}
            className="edu-backdrop fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/90 p-3 sm:p-6 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="edu-modal relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-800 bg-zinc-900/80 px-4 py-3 sm:px-5">
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-indigo-400">{`// ${preview.file}`}</p>
                  <h3 id="edu-lightbox-title" className="truncate text-sm font-semibold text-white">
                    {preview.title} · {preview.subtitle}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {activeMedia.length > 1 && (
                    <div className="hidden sm:flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-950 p-1">
                      {activeMedia.map((item, idx) => (
                        <button
                          key={item.src}
                          type="button"
                          onClick={() => setPreviewIndex(idx)}
                          className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors ${previewIndex === idx
                            ? "bg-indigo-500/20 text-indigo-300"
                            : "text-zinc-400 hover:text-zinc-200"
                            }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {activeMedia.length > 1 && (
                    <span className="sm:hidden font-mono text-[11px] text-zinc-400">
                      {previewIndex + 1}/{activeMedia.length}
                    </span>
                  )}

                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setPreviewIndex(null)}
                    aria-label="Close preview"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-700 text-zinc-300 transition-colors hover:border-indigo-400 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="relative flex items-center justify-center bg-zinc-950 p-2 sm:p-4">
                {activeMedia.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setPreviewIndex((i) => (i - 1 + activeMedia.length) % activeMedia.length)}
                    aria-label="Previous image"
                    className="absolute left-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-900/85 text-zinc-200 backdrop-blur-sm transition-colors hover:border-indigo-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}

                <img
                  src={preview.src}
                  alt={preview.alt}
                  className="max-h-[82vh] w-auto max-w-full rounded-lg object-contain"
                />

                {activeMedia.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setPreviewIndex((i) => (i + 1) % activeMedia.length)}
                    aria-label="Next image"
                    className="absolute right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-zinc-700/80 bg-zinc-900/85 text-zinc-200 backdrop-blur-sm transition-colors hover:border-indigo-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}