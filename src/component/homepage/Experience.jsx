"use client";

import React from "react";
import { Briefcase } from "lucide-react";
import { AnimatedGridPattern } from "../backgrounds/ShadcnBackgrounds";

const experiences = [
    {
        role: "Software Developer",
        company: "Mobrilz Pvt. Ltd. (Onsite)",
        duration: "Nov 2025 – Present",
        current: true,
        description:
            "Developed responsive web pages and worked on front-end and back-end integration. Focused on clean UI, form handling, and performance optimization. Deployed 3-4 projects to production on Ubuntu with PM2, Nginx and SSH.",
        tech: ["HTML", "CSS", "JavaScript", "MERN Stack", "MySQL", "Next.js", "Git", "PM2", "Nginx"],
    },
    {
        role: "Full Stack Intern",
        company: "JS Technova",
        duration: "Dec 2024 – May 2025",
        current: false,
        description:
            "Completed full stack development internship. Built multiple mini projects and learned frontend and backend technologies with real-world use cases.",
        tech: ["HTML", "CSS", "JavaScript", "React", "Git", "MERN Stack"],
    },
    {
        role: "Software Developer Intern",
        company: "Mobrilz Pvt. Ltd. (Onsite)",
        duration: "Jul 2024 – Oct 2024",
        current: false,
        description:
            "Worked on building and enhancing client-focused web applications. Collaborated with developers, fixed bugs, and implemented new UI features using modern web technologies.",
        tech: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Git"],
    },
];

export default function Experience() {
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
                        <span>03 entries</span>
                        <span className="h-px w-12 bg-zinc-300 dark:bg-zinc-800" />
                        <span className="hidden sm:inline">most recent first</span>
                    </div>
                </div>

                <div className="flex flex-col gap-6">
                    {experiences.map((exp, index) => (
                        <article
                            key={`${exp.role}-${exp.company}`}
                            className="group relative overflow-hidden rounded-[28px] border border-zinc-200/80 bg-white shadow-sm transition-[border-color,box-shadow] duration-300 hover:border-indigo-300 hover:shadow-[0_24px_60px_-32px_rgba(79,70,229,0.45)] dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-500/40 dark:hover:shadow-[0_24px_60px_-32px_rgba(0,0,0,0.9)]"
                        >
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_90%_0%,rgba(99,102,241,0.1),transparent_38%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                            />
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute right-6 top-3 hidden font-mono text-5xl font-semibold text-zinc-100 dark:text-white/[0.04] sm:block"
                            >
                                0{index + 1}
                            </span>

                            <div className="relative flex flex-col sm:flex-row">
                                <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-b border-zinc-200/70 bg-zinc-50/80 px-5 py-3 sm:w-28 sm:flex-col sm:items-start sm:justify-center sm:border-b-0 sm:border-r dark:border-zinc-800 dark:bg-zinc-950/40 sm:py-6">
                                    <div>
                                        <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400">
                                            Exp
                                        </span>
                                        <span className="mt-1 block text-sm font-semibold text-zinc-700 dark:text-zinc-200">
                                            0{index + 1}
                                        </span>
                                    </div>
                                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-indigo-200/70 bg-indigo-50 text-indigo-600 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-300">
                                        <Briefcase className="h-4 w-4" />
                                    </div>
                                </div>

                                <div className="min-w-0 flex-1 p-5 sm:p-6">
                                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex flex-wrap items-center gap-2">
                                            {exp.current && (
                                                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/20 bg-indigo-50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-indigo-700 dark:border-indigo-400/20 dark:bg-indigo-500/10 dark:text-indigo-200">
                                                    <span className="relative flex h-1.5 w-1.5">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
                                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500" />
                                                    </span>
                                                    Current
                                                </span>
                                            )}
                                            <span className="rounded-lg border border-zinc-200/70 bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-800/80 dark:text-zinc-300">
                                                {exp.duration}
                                            </span>
                                        </div>
                                        <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-400 sm:block">
                                            role / {index + 1}
                                        </span>
                                    </div>

                                    <h3 className="relative mt-4 text-xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-2xl">
                                        {exp.role}
                                    </h3>
                                    <p className="relative mt-1 flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                                        <span className="h-1 w-1 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                                        {exp.company}
                                    </p>

                                    <div className="relative mt-5 flex gap-3 rounded-2xl border border-zinc-200/70 bg-zinc-50/70 p-4 dark:border-white/5 dark:bg-white/[0.02]">
                                        <span className="mt-0.5 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                                            &gt;
                                        </span>
                                        <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                                            {exp.description}
                                        </p>
                                    </div>

                                    <div className="relative mt-5 flex flex-wrap items-center gap-2 border-t border-zinc-200/70 pt-4 dark:border-zinc-800">
                                        <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
                                            Stack
                                        </span>
                                        {exp.tech.map((tech, i) => (
                                            <span
                                                key={i}
                                                className="rounded-lg border border-indigo-100 bg-indigo-50/70 px-2 py-1 font-mono text-[10px] text-indigo-700 dark:border-indigo-400/15 dark:bg-indigo-500/10 dark:text-indigo-200"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
