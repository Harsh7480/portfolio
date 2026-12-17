import React from "react";
import { Code2, Database, Sparkles, User } from "lucide-react";
import { DotPattern } from "../backgrounds/ShadcnBackgrounds";

const About = () => {
  return (
    <section className="relative overflow-hidden py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <DotPattern />

      <div className="relative max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <span className="inline-block text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 rounded-full">
            About
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
            A bit about me
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Portrait Tile */}
          <div className="lg:col-span-4 group rounded-2xl overflow-hidden bg-zinc-50/90 dark:bg-zinc-900/70 border border-zinc-200/80 dark:border-zinc-800 p-2.5 flex flex-col">
            <div className="relative flex-1 min-h-[260px] sm:min-h-[380px] rounded-xl overflow-hidden">
              <img
                src="/images/unnamed1.jpg"
                alt="Harsh Jaiswal"
                className="w-full h-full object-cover hidden sm:block transition-transform duration-700 group-hover:scale-105"
              />
              <img
                src="/images/my_image.jpg"
                alt="Harsh Jaiswal"
                className="w-full h-64 object-cover sm:hidden transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                <p className="text-[11px] font-mono text-zinc-300">B.Tech CSE · 2025</p>
                <p className="text-base font-semibold">Harsh Jaiswal</p>
              </div>
            </div>
          </div>

          {/* Right Bento Stack */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Bio */}
            <div className="sm:col-span-2 rounded-2xl bg-white/85 dark:bg-zinc-900/70 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-6 sm:p-7 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="flex items-center gap-2.5 mb-3">
                <User className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
                <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Background
                </h3>
              </div>

              <div className="space-y-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                <p>
                  I’m <span className="font-semibold text-zinc-950 dark:text-white">Harsh Jaiswal</span>, a Software Developer focused on building clean, responsive, and reliable web applications.
                </p>
                <p>
                  With hands-on experience in the <span className="font-medium text-zinc-900 dark:text-zinc-100">MERN stack</span> and <span className="font-medium text-zinc-900 dark:text-zinc-100">Next.js</span>, I’ve built projects including a College Recommendation Platform (Collegecue), a Hospital OPD Management System, and a Gemini Clone.
                </p>
                <p>
                  I’ve also completed training in Data Analytics (Power BI) and Soft Skills, bridging engineering execution with clear communication.
                </p>
              </div>
            </div>

            {/* Frontend Focus */}
            <div className="rounded-2xl bg-white/85 dark:bg-zinc-900/70 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-900 dark:text-white mb-3">
                <Code2 className="w-4 h-4" />
              </div>
              <h4 className="font-semibold text-zinc-950 dark:text-white text-sm mb-1.5">
                Frontend Architecture
              </h4>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Component-driven UIs with React, Next.js, TypeScript, and Tailwind CSS.
              </p>
            </div>

            {/* Backend Focus */}
            <div className="rounded-2xl bg-white/85 dark:bg-zinc-900/70 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
              <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-zinc-900 dark:text-white mb-3">
                <Database className="w-4 h-4" />
              </div>
              <h4 className="font-semibold text-zinc-950 dark:text-white text-sm mb-1.5">
                APIs &amp; Data
              </h4>
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                RESTful backends with Node.js, Express, MongoDB, SQL, and Power BI analytics.
              </p>
            </div>

            {/* Status Strip */}
            <div className="sm:col-span-2 rounded-2xl bg-zinc-50/90 dark:bg-zinc-900/60 border border-zinc-200/80 dark:border-zinc-800 px-5 py-3.5 flex items-center gap-3">
              <Sparkles className="w-4 h-4 text-indigo-500 dark:text-cyan-400 flex-shrink-0" />
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                Currently working at <span className="font-medium text-zinc-900 dark:text-white">Mobrilz Pvt. Ltd.</span> and open to impactful collaborations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
