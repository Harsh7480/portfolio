"use client";

import React, { useState } from "react";
import { AnimatedGridPattern } from "../backgrounds/ShadcnBackgrounds";

const experiences = [
    {
        file: "developer.ts",
        role: "Software Developer",
        company: "Mobrilz Pvt. Ltd. (Onsite)",
        duration: "Nov 2025 – Present",
        current: true,
        description:
            "Developed responsive web pages and worked on front-end and back-end integration. Focused on clean UI, form handling, and performance optimization. Deployed 3-4 projects to production on Ubuntu with PM2, Nginx and SSH.",
        tech: ["MERN Stack", "Next.js", "JavaScript", "HTML", "CSS", "MySQL", "Git", "PM2", "Nginx"],
    },
    {
        file: "intern.ts",
        role: "Software Developer Intern",
        company: "Mobrilz Pvt. Ltd. (Onsite)",
        duration: "Jul 2025 – Oct 2025",
        current: false,
        description:
            "Worked on building and enhancing client-focused web applications. Collaborated with developers, fixed bugs, and implemented new UI features using modern web technologies.",
        tech: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Git"],
    },
];

export default function Experience() {
    const [active, setActive] = useState(0);

    const handleKeyDown = (event) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        const next = (active + step + experiences.length) % experiences.length;
        setActive(next);
        document.getElementById(`exp-tab-${next}`)?.focus();
    };

    return (
        <section
            id="experience"
            className="relative isolate py-20 border-b border-zinc-200/70 dark:border-zinc-800/70"
        >
            <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
                <AnimatedGridPattern />
            </div>

            <div className="relative mx-auto max-w-6xl px-6">
                <div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <span className="inline-block text-sm font-mono text-indigo-600 dark:text-indigo-400">
                            {"// career_log"}
                        </span>
                        <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                            Where I’ve Worked<span className="text-indigo-600 dark:text-indigo-400">.</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                        <span>{String(experiences.length).padStart(2, "0")} entries</span>
                        <span className="h-px w-12 bg-zinc-300 dark:bg-zinc-800" />
                        <span className="hidden sm:inline">most recent first</span>
                    </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white font-mono shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                    <div
                        role="tablist"
                        aria-label="Roles"
                        onKeyDown={handleKeyDown}
                        className="flex overflow-x-auto border-b border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950"
                    >
                        {experiences.map((exp, index) => (
                            <button
                                key={exp.file}
                                type="button"
                                role="tab"
                                id={`exp-tab-${index}`}
                                aria-selected={active === index}
                                aria-controls={`exp-panel-${index}`}
                                tabIndex={active === index ? 0 : -1}
                                onClick={() => setActive(index)}
                                className={`flex shrink-0 cursor-pointer items-center gap-2 border-r border-t-2 border-r-zinc-200 px-5 py-2.5 text-xs transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-400 dark:border-r-zinc-800 ${active === index
                                    ? "border-t-indigo-500 bg-white text-zinc-950 dark:bg-zinc-900 dark:text-white"
                                    : "border-t-transparent text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                                    }`}
                            >
                                {exp.file}
                                {exp.current && (
                                    <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75 motion-reduce:hidden" />
                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500" />
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Panels share one grid cell, so the card height stays the same when switching tabs */}
                    <div className="grid">
                        {experiences.map((exp, index) => (
                            <div
                                key={exp.file}
                                role="tabpanel"
                                id={`exp-panel-${index}`}
                                aria-labelledby={`exp-tab-${index}`}
                                className={`col-start-1 row-start-1 p-5 sm:px-6 ${active === index ? "" : "invisible"}`}
                            >
                                <h3 className="text-lg font-semibold text-zinc-950 dark:text-white">{exp.role}</h3>
                                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                    <a
                                        href="https://mobrilz.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-indigo-600 underline underline-offset-4 hover:text-indigo-500 dark:text-indigo-300 dark:hover:text-indigo-200"
                                    >
                                        {exp.company}
                                        <span className="sr-only"> (opens in a new tab)</span>
                                    </a>{" "}
                                    · {exp.duration}
                                </p>
                                <p className="mt-3 max-w-4xl font-sans text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                                    {exp.description}
                                </p>
                                <p className="mt-3 text-xs leading-6 text-indigo-700 dark:text-indigo-300">
                                    {exp.tech.join(", ")}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}