"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, Github, Linkedin, Mail, ArrowUpRight, Terminal } from "lucide-react";
import { AnimatedGridPattern, Spotlight } from "../backgrounds/ShadcnBackgrounds";

// TODO: replace the placeholders with your real numbers / project
const stats = [
  { value: "5+", label: "Projects shipped" },
  { value: "1+ yrs", label: "Hands-on experience" },
  { value: "B.Tech", label: "CSE, 2025" },
];

const techs = ["Next.js", "React", "Node.js", "MongoDB", "Tailwind CSS", "Chakra UI", "Power BI"];
const roles = ["Full-Stack Developer", "Software developer"];

const currentProject = { name: "[YOUR CURRENT PROJECT]", href: "/projects" };

const chip =
  "px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/70 text-xs font-mono text-zinc-700 dark:text-zinc-300 whitespace-nowrap";

const socialBtn =
  "p-2.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors";

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const current = roles[roleIndex];
    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), 2600);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      const t = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setText(current.slice(0, text.length + (deleting ? -1 : 1)));
    }, deleting ? 140 : 220);
    return () => clearTimeout(t);
  }, [text, deleting, roleIndex]);

  const displayText =
    typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ? roles[0]
      : text;
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 md:pt-36 pb-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <Spotlight />
      <AnimatedGridPattern />

      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* ───────────── Left Column ───────────── */}
        <div className="lg:col-span-7 text-center lg:text-left animate-slide-left">
          {/* Status chips */}
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for work
            </span>

            {/* <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-mono">
              <MapPin className="w-3 h-3" />
              Noida, India
            </span> */}
          </div>

          {/* Eyebrow + headline */}
          <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400 mb-3">
            &lt;hello_world /&gt; I&apos;m Harsh Jaiswal{" "}
            <span className="inline-block animate-wave">👋</span>
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
            I build fast, accessible &amp;{" "}
            <span className="text-indigo-600 dark:text-indigo-400 underline decoration-4 decoration-indigo-500/50 underline-offset-8">
              scalable
            </span>{" "}
            web products.
          </h1>

          {/* Terminal-style role */}
          <div className="mt-6 inline-flex items-center gap-3 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 font-mono text-base sm:text-lg">
            <span className="text-zinc-400 dark:text-zinc-500">$</span>
            <span className="inline-flex min-w-[18ch] items-center text-zinc-900 dark:text-zinc-100">
              <span suppressHydrationWarning>{displayText}</span>
              <span className="ml-0.5 w-2.5 h-5 bg-indigo-500 animate-blink motion-reduce:animate-none" />
            </span>
          </div>

          <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Software Developer at Mobrilz crafting production-ready apps with{" "}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">Next.js</span>,{" "}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">React</span> and the{" "}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">MERN stack</span>, from
            clean UI to solid APIs.
          </p>

          {/* Action Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white dark:bg-indigo-400 dark:text-zinc-950 text-sm font-semibold hover:bg-indigo-500 dark:hover:bg-indigo-300 transition-all shadow-sm"
            >
              View Projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              Contact Me
            </Link>

            <div className="flex items-center gap-1.5 sm:ml-2">
              <a href="https://github.com/Harsh7480" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={socialBtn}>
                <Github className="w-4 h-4" />
              </a>
              <a href="https://www.linkedin.com/in/harsh-jaiswal-294940202/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={socialBtn}>
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="mailto:jaiswalharsh351@gmail.com" aria-label="Email" className={socialBtn}>
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Stats strip */}
          {/* <div className="mt-10 grid grid-cols-3 max-w-xl mx-auto lg:mx-0 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/50 divide-x divide-zinc-200 dark:divide-zinc-800">
            {stats.map((s) => (
              <div key={s.label} className="px-4 py-3.5 text-left">
                <p className="text-xl sm:text-2xl font-bold text-zinc-950 dark:text-white">{s.value}</p>
                <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div> */}

          {/* Tech marquee */}
          <div className="mt-8 overflow-hidden border-t border-zinc-200 pt-4 dark:border-white/10">
            <div className="animate-scroll flex min-w-max">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex min-w-max items-center gap-8 pr-8">
                  {techs.map((t) => (
                    <span
                      key={`${copy}-${t}`}
                      className="flex items-center gap-8 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-600"
                    >
                      <span>{t}</span>
                      <span className="text-indigo-500/70 dark:text-indigo-300/60">◆</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ───────────── Right Column ───────────── */}
        <div className="lg:col-span-5 animate-slide-right">
          <div className="flex flex-col gap-3.5 max-w-md mx-auto lg:max-w-none">
            {/* Profile card */}
            <div className="group rounded-3xl bg-zinc-50/90 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-4 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
              <div className="flex items-center gap-5">
                <div className="relative flex-shrink-0">
                  <div className="p-1 rounded-[1.4rem] border-2 border-indigo-500/70">
                    <div className="relative w-24 h-32 sm:w-28 sm:h-36 rounded-2xl overflow-hidden">
                      <img
                        src="/images/hero-profile.jpg"
                        alt="Harsh Jaiswal"
                        className="w-full h-full object-cover object-[50%_75%] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-mono text-indigo-600 dark:text-cyan-400">@harsh7480</p>
                  <p className="text-xl font-bold text-zinc-900 dark:text-white truncate">Harsh Jaiswal</p>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-0.5">Software Developer @ Mobrilz</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {["Next.js", "MERN", "Power BI"].map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 text-[10px] font-mono text-zinc-700 dark:text-zinc-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Code card (editor window) */}
            <div className="rounded-3xl bg-zinc-950 dark:bg-zinc-900/90 border border-zinc-800 shadow-lg text-left font-mono text-xs overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3 border-b border-zinc-800 bg-zinc-900/60">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
                  <Terminal className="w-3 h-3" />
                  profile.ts
                </span>
              </div>

              <div className="flex gap-4 px-5 py-4 leading-7 text-zinc-300">
                <div aria-hidden="true" className="select-none text-right text-zinc-600">
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <p key={n}>{n}</p>
                  ))}
                </div>
                <div className="min-w-0 break-words">
                  <p>
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-cyan-300">developer</span>{" "}
                    <span className="text-zinc-500">=</span> {"{"}
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">role:</span>{" "}
                    <span className="text-emerald-400">&quot;Full Stack Developer&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">stack:</span>{" "}
                    <span className="text-amber-300">[&quot;Next.js&quot;, &quot;React&quot;, &quot;Node&quot;, &quot;MongoDB&quot;]</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">education:</span>{" "}
                    <span className="text-emerald-400">&quot;B.Tech CSE (2025)&quot;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">available:</span>{" "}
                    <span className="text-cyan-400">true</span>,
                  </p>
                  <p>{"};"}</p>
                  <p className="text-zinc-500">
                    {"// let's build something great"}
                    <span className="inline-block w-2 h-4 ml-1 align-middle bg-indigo-400 animate-blink motion-reduce:animate-none" />
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between px-5 py-2.5 border-t border-zinc-800 bg-zinc-900/60 text-[11px] text-zinc-400">
                <span>TypeScript</span>
                {/* <span>Noida, IN</span> */}
                <span className="text-emerald-400">● ready</span>
              </div>
            </div>

            {/* Currently building */}
            {/* <Link
              href={currentProject.href}
              className="group flex items-center justify-between rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 px-5 py-4 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                  Currently building
                </p>
                <p className="mt-1 text-base font-semibold text-zinc-900 dark:text-white">
                  {currentProject.name}
                </p>
              </div>
              <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white dark:bg-indigo-400 dark:text-zinc-950 transition-transform group-hover:scale-105">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </Link> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;