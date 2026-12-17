import React from "react";
import Link from "next/link";
import { MapPin, Github, Linkedin, Mail, ArrowUpRight, Terminal } from "lucide-react";
import { AnimatedGridPattern, Spotlight } from "../backgrounds/ShadcnBackgrounds";

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 md:pt-36 pb-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <Spotlight />
      <AnimatedGridPattern />

      <div className="relative max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7 text-center lg:text-left animate-slide-left">
          <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-medium">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Available for work
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-mono">
              <MapPin className="w-3 h-3" />
              Noida, India
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08]">
            Harsh Jaiswal{" "}
            <span className="animate-wave text-3xl sm:text-4xl lg:text-5xl">👋</span>
            <span className="block mt-2 text-2xl sm:text-3xl lg:text-4xl font-semibold bg-gradient-to-r from-zinc-700 via-indigo-600 to-cyan-500 dark:from-zinc-200 dark:via-indigo-400 dark:to-cyan-400 bg-clip-text text-transparent animate-gradient-text">
              Full Stack Developer
            </span>
          </h1>

          <p className="mt-5 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            I design and engineer fast, accessible, and scalable web applications with{" "}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">Next.js</span>,{" "}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">React</span>, and the{" "}
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">MERN stack</span>.
          </p>

          {/* Action Bar */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 text-sm font-medium hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-all shadow-sm"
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
              <a
                href="https://github.com/Harsh7480"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/harsh-jaiswal-294940202/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="mailto:jaiswalharsh351@gmail.com"
                aria-label="Email"
                className="p-2.5 rounded-xl bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Bento Developer Cluster */}
        <div className="lg:col-span-5 animate-slide-right">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 max-w-md mx-auto lg:max-w-none">
            {/* Portrait Bento Tile */}
            <div className="group rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-3 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
              <div className="flex items-center gap-4">
                <div className="relative w-24 h-32 sm:w-28 sm:h-36 rounded-xl overflow-hidden flex-shrink-0 border border-zinc-200 dark:border-zinc-800">
                  <img
                    src="/images/hero-profile.jpg"
                    alt="Harsh Jaiswal"
                    className="w-full h-full object-cover object-[50%_75%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono text-indigo-600 dark:text-cyan-400">
                    @harsh7480
                  </p>
                  <p className="text-base font-bold text-zinc-900 dark:text-white truncate">
                    Harsh Jaiswal
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                    Software Developer @ Mobrilz
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 text-[10px] font-mono text-zinc-700 dark:text-zinc-300">
                      Next.js
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 text-[10px] font-mono text-zinc-700 dark:text-zinc-300">
                      MERN
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-zinc-200/70 dark:bg-zinc-800 text-[10px] font-mono text-zinc-700 dark:text-zinc-300">
                      Power BI
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Code Profile Bento Card */}
            <div className="rounded-2xl bg-zinc-950 dark:bg-zinc-900/90 border border-zinc-800 p-4 shadow-lg text-left font-mono text-xs overflow-hidden">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-800">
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

              <div className="space-y-1 leading-relaxed text-zinc-300">
                <p>
                  <span className="text-indigo-400">const</span>{" "}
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
