"use client";

import React, { useEffect, useRef } from "react";
import { Briefcase } from "lucide-react";
import { AnimatedGridPattern } from "../backgrounds/ShadcnBackgrounds";

const STICKY_TOP = 112; // px from the top of the screen, should clear your fixed navbar
const STICKY_STEP = 16; // px that each stacked card peeks out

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
    const cardRefs = useRef([]);
    const innerRefs = useRef([]);

    // Scroll-stack effect: the card underneath scales down and darkens
    // while the next card slides over it.
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;

        const update = () => {
            frame = 0;
            innerRefs.current.forEach((inner, i) => {
                const next = cardRefs.current[i + 1];
                if (!inner || !next) return;

                const nextStickyTop = STICKY_TOP + (i + 1) * STICKY_STEP;
                const distance = next.getBoundingClientRect().top - nextStickyTop;
                const progress = 1 - Math.min(Math.max(distance / inner.offsetHeight, 0), 1);

                inner.style.transform = `scale(${1 - progress * 0.05})`;
                inner.style.filter = `brightness(${1 - progress * 0.12})`;
            });
        };

        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame) cancelAnimationFrame(frame);
        };
    }, []);

    return (
        // overflow-clip (not overflow-hidden) so position: sticky keeps working
        <section id="experience" className="relative overflow-clip py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
            <AnimatedGridPattern />

            <div className="relative max-w-6xl mx-auto px-6">
                <div className="mb-12">
                    <span className="inline-block text-sm font-mono text-indigo-600 dark:text-indigo-400">
                        {"// experience"}
                    </span>
                    <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                        Where I’ve Worked
                    </h2>
                </div>

                {/* Stacking timeline */}
                <div className="relative pl-7 sm:pl-10">
                    <div
                        aria-hidden="true"
                        className="absolute left-2.5 sm:left-4 top-3 bottom-3 w-px bg-zinc-200 dark:bg-zinc-800"
                    />

                    {experiences.map((exp, index) => (
                        <div
                            key={index}
                            ref={(el) => (cardRefs.current[index] = el)}
                            className="sticky group pb-6 sm:pb-8"
                            style={{ top: STICKY_TOP + index * STICKY_STEP }}
                        >
                            <div className="absolute -left-7 sm:-left-10 top-6 flex items-center justify-center w-5 h-5 sm:w-8 sm:h-8">
                                {exp.current ? (
                                    <span className="relative flex h-3 w-3">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 ring-4 ring-white dark:ring-zinc-950"></span>
                                    </span>
                                ) : (
                                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-400 dark:bg-zinc-600 ring-4 ring-white dark:ring-zinc-950 group-hover:bg-zinc-900 dark:group-hover:bg-white transition-colors"></span>
                                )}
                            </div>

                            {/* Opaque background so stacked cards don't show through each other */}
                            <div
                                ref={(el) => (innerRefs.current[index] = el)}
                                className="origin-top will-change-transform rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 p-5 sm:p-6 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200"
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                                    <div className="flex items-center gap-3.5">
                                        <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-800 dark:text-zinc-200 flex-shrink-0">
                                            <Briefcase className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <h3 className="text-base sm:text-lg font-semibold text-zinc-950 dark:text-white">
                                                {exp.role}
                                            </h3>
                                            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                                                {exp.company}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 self-start sm:self-center">
                                        {exp.current && (
                                            <span className="px-2 py-0.5 text-[11px] font-medium rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                                                Current
                                            </span>
                                        )}
                                        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-2.5 py-1 rounded-lg border border-zinc-200/70 dark:border-zinc-800">
                                            {exp.duration}
                                        </span>
                                    </div>
                                </div>

                                <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-4">
                                    {exp.description}
                                </p>

                                <div className="flex flex-wrap gap-1.5">
                                    {exp.tech.map((tech, i) => (
                                        <span
                                            key={i}
                                            className="px-2.5 py-0.5 text-[11px] font-mono rounded-md bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}