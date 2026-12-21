"use client";

import React, { useState } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Header from "../Header";
import Footer from "../Footer";
import { AnimatedGridPattern, Spotlight } from "../backgrounds/ShadcnBackgrounds";

const projects = [
  {
    id: 7,
    title: "Barci Repairs",
    category: "Full Stack",
    description:
      "A comprehensive repair service management platform that streamlines customer bookings, service management, subscriptions, and communication, built end-to-end from development to deployment.",
    image: "/images/barci-repairs.png",
    tags: ["Next.js", "React.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    link: "https://barcirepairs.co.uk/",
    featured: true,
  },
  {
    id: 8,
    title: "Piggyback Piggybank",
    category: "Full Stack",
    description:
      "A traveler-to-shipper marketplace platform connecting travelers and customers to facilitate shipment coordination and delivery management, built end-to-end from development to deployment.",
    image: "/images/piggyback-piggybank.png",
    tags: ["Next.js", "React.js", "Node.js", "PostgreSQL", "Tailwind CSS"],
    link: "https://piggybackpiggybank.com/",
    featured: true,
  },
  {
    id: 1,
    title: "Gemini Clone",
    category: "Full Stack",
    description:
      "A responsive Gemini clone offering intelligent chat, instant responses, and an interactive user experience.",
    image: "/images/Gemni.png",
    tags: ["MongoDB", "JavaScript", "Express.js", "React.js", "API Integration"],
    link: "#",
    featured: true,
  },
  {
    id: 2,
    title: "SEO India Tech",
    category: "Full Stack",
    description:
      "A digital marketing platform offering SEO tools, analytics, and strategies to boost online presence.",
    image: "/images/Seoindiatech.png",
    tags: ["MongoDB", "Express", "React.js", "Next.js", "Node.js"],
    link: "https://www.seoindiatech.com/",
    featured: true,
  },
  {
    id: 3,
    title: "Weather App",
    category: "Frontend",
    description:
      "A real-time weather forecasting app with interactive maps and detailed climate data.",
    image: "/images/Weather-app.png",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    link: "#",
    featured: false,
  },
  {
    id: 4,
    title: "Hospital OPD Website",
    category: "Full Stack",
    description:
      "A responsive hospital OPD website simplifying appointment booking, patient management, and doctor scheduling.",
    image: "/images/hospital.png",
    tags: ["MongoDB", "Express", "React.js", "Node.js"],
    link: "#",
    featured: false,
  },
  {
    id: 5,
    title: "Power BI Dashboard",
    category: "Analytics",
    description:
      "An interactive Power BI dashboard with KPIs, charts, slicers, and filters for real-time insights.",
    image: "/images/dashboard.png",
    tags: ["Power BI", "Excel", "DAX", "Power Query"],
    link: "#",
    featured: false,
  },
  {
    id: 6,
    title: "Digital Marketing Website",
    category: "Full Stack",
    description:
      "A responsive digital marketing website offering SEO tools, analytics, and strategies to boost online presence.",
    image: "/images/dgm.png",
    tags: ["HTML5", "CSS3", "JavaScript", "MySQL", "PHP", "Git"],
    link: "#",
    featured: false,
  },
];

const categories = ["All", "Full Stack", "Frontend", "Analytics"];

function ProjectHero() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-zinc-50 text-zinc-950 transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/30 to-zinc-50 dark:from-zinc-950 dark:via-indigo-950/10 dark:to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(99,102,241,0.1),transparent_32%)] dark:bg-[radial-gradient(circle_at_10%_0%,rgba(99,102,241,0.12),transparent_32%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_30%,rgba(129,140,248,0.07),transparent_30%)] dark:bg-[radial-gradient(circle_at_90%_30%,rgba(99,102,241,0.08),transparent_30%)]" />
        <AnimatedGridPattern />
        <span
          className="absolute -bottom-16 left-[-2rem] select-none text-[20vw] font-black leading-none tracking-[-0.08em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(99, 102, 241, 0.12)" }}
        >
          PROJECTS
        </span>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />
      </div>
      <Spotlight />
      <Header />

      <main className="relative mx-auto max-w-6xl px-6 pb-24 pt-32">
        <div className="mb-12 animate-slide-up">
          <p className="font-mono text-sm text-indigo-600 dark:text-indigo-400">
            {"// selected_projects"}
          </p>

          <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1 className="text-4xl font-semibold leading-[0.95] tracking-[-0.06em] text-zinc-950 dark:text-white sm:text-6xl">
                Projects<span className="text-indigo-600 dark:text-indigo-400">.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
                Full-stack applications, client platforms, and data dashboards I&apos;ve built with
                a focus on clean UI and real-world utility.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-[10px] uppercase tracking-[0.16em] sm:gap-3 lg:self-start">
              <div className="rounded-xl border border-zinc-200/80 bg-white/70 px-3 py-3 text-center backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/70">
                <span className="block text-zinc-400">total</span>
                <span className="mt-1 block text-indigo-600 dark:text-indigo-400">
                  {String(projects.length).padStart(2, "0")}
                </span>
              </div>
              <div className="rounded-xl border border-zinc-200/80 bg-white/70 px-3 py-3 text-center backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/70">
                <span className="block text-zinc-400">showing</span>
                <span className="mt-1 block text-zinc-900 dark:text-white">
                  {String(filteredProjects.length).padStart(2, "0")}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-zinc-200/80 pt-5 dark:border-zinc-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              <span>filter_by</span>
              <span className="h-px w-10 bg-zinc-300 dark:bg-zinc-800" />
              <span className="text-indigo-600 dark:text-indigo-400">{activeCategory}</span>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 self-start rounded-xl border border-zinc-200/80 bg-white/80 p-1 backdrop-blur-xl dark:border-zinc-800 dark:bg-zinc-900/80">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeCategory === category
                      ? "bg-indigo-600 text-white shadow-sm dark:bg-indigo-400 dark:text-zinc-950"
                      : "text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group relative flex flex-col overflow-hidden rounded-[24px] border border-zinc-200/80 bg-white/85 shadow-sm backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300/70 hover:shadow-lg hover:shadow-indigo-500/5 dark:border-zinc-800 dark:bg-zinc-900/75 dark:hover:border-indigo-400/30"
            >
              <div className="absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-indigo-500/0 to-transparent transition-all duration-300 group-hover:via-indigo-500/70" />

              <div className="relative h-52 overflow-hidden border-b border-zinc-200/70 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-zinc-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <span className="absolute left-3 top-3 rounded-full border border-zinc-200/80 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85 dark:text-zinc-300">
                  {project.category}
                </span>

                <span className="absolute right-3 top-3 rounded-full border border-zinc-200/80 bg-white/90 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85 dark:text-zinc-400">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {project.featured && (
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-indigo-600 px-2.5 py-0.5 text-[11px] font-medium text-white dark:bg-indigo-400 dark:text-zinc-950">
                    <Sparkles className="h-3 w-3" />
                    Featured
                  </span>
                )}
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="mb-3 flex items-start justify-between gap-4">
                  <h2 className="text-base font-semibold tracking-tight text-zinc-950 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-300">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300" />
                </div>

                <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {project.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-zinc-200/70 bg-zinc-100/80 px-2 py-0.5 font-mono text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-800/90 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-zinc-200/70 pt-4 dark:border-zinc-800">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400">
                    case_file
                  </span>
                  {project.link && project.link !== "#" ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 transition-colors hover:text-indigo-600 dark:text-zinc-100 dark:hover:text-indigo-300"
                    >
                      View Project
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-400 dark:text-zinc-500">
                      Private / Demo
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProjectHero;
