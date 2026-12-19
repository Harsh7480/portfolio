"use client";

import React, { useState } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import Header from '../Header';
import Footer from '../Footer';
import { AnimatedGridPattern, Spotlight } from '../backgrounds/ShadcnBackgrounds';

const projects = [
  {
    id: 1,
    title: 'Gemini Clone',
    category: 'Full Stack',
    description: 'A responsive Gemini clone offering intelligent chat, instant responses, and interactive user experience.',
    image: '/images/Gemni.png',
    tags: ['MongoDB', 'JavaScript', 'Express.js', 'React.js', 'API Integration'],
    link: '#',
    featured: true,
  },
  {
    id: 2,
    title: 'SEO India Tech',
    category: 'Full Stack',
    description: 'A digital marketing platform offering SEO tools, analytics, and strategies to boost online presence.',
    image: '/images/Seoindiatech.png',
    tags: ['MongoDB', 'Express', 'React.js', 'Next.js', 'Node.js'],
    link: 'https://www.seoindiatech.com/',
    featured: true,
  },
  {
    id: 3,
    title: 'Weather App',
    category: 'Frontend',
    description: 'A real-time weather forecasting app with interactive maps and detailed climate data.',
    image: '/images/Weather-app.png',
    tags: ['HTML', 'CSS', 'JavaScript', 'React'],
    link: '#',
    featured: false,
  },
  {
    id: 4,
    title: 'Hospital OPD Website',
    category: 'Full Stack',
    description: 'A responsive hospital OPD website simplifying appointment booking, patient management, and doctor scheduling efficiently.',
    image: '/images/hospital.png',
    tags: ['MongoDB', 'Express', 'React.js', 'Node.js'],
    link: '#',
    featured: false,
  },
  {
    id: 5,
    title: 'Power BI Dashboard',
    category: 'Analytics',
    description: 'Designed an interactive Power BI dashboard with KPIs, charts, slicers, and filters for real-time insights.',
    image: '/images/dashboard.png',
    tags: ["Power BI", "Excel", "DAX", "Power Query"],
    link: '#',
    featured: false,
  },
  {
    id: 6,
    title: 'Digital Marketing Website',
    category: 'Full Stack',
    description: 'Developed a responsive digital marketing website offering SEO tools, analytics, and strategies to boost online presence.',
    image: '/images/dgm.png',
    tags: ["HTML5", "CSS3", "JavaScript", "MySQL", "PHP", "Git"],
    link: '#',
    featured: false,
  }
];

const categories = ['All', 'Full Stack', 'Frontend', 'Analytics'];

function ProjectHero() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="relative isolate overflow-hidden min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-950 dark:text-zinc-100 transition-colors duration-300">
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/50 to-zinc-50 dark:from-zinc-950 dark:via-indigo-950/20 dark:to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_0%,rgba(99,102,241,0.18),transparent_34%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_30%,rgba(129,140,248,0.12),transparent_32%)] dark:bg-[radial-gradient(circle_at_90%_30%,rgba(99,102,241,0.14),transparent_32%)]" />
        <AnimatedGridPattern />
        <span
          className="absolute -bottom-16 left-[-2rem] select-none text-[20vw] font-black leading-none tracking-[-0.08em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(99, 102, 241, 0.12)" }}
        >
          PROJECTS
        </span>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
      </div>
      <Spotlight />
      <Header />

      <main className="relative pt-32 pb-24 max-w-6xl mx-auto px-6">
        <div className="mb-12 animate-slide-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/70 bg-indigo-50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-200">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-300" />
            selected_projects
          </div>
          <div className="mt-5 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h1 className="text-4xl sm:text-6xl font-semibold leading-[0.95] tracking-[-0.06em] text-zinc-950 dark:text-white">
                Projects<span className="text-indigo-600 dark:text-indigo-400">.</span>
              </h1>
              <p className="mt-4 text-base leading-7 text-zinc-600 dark:text-zinc-400 max-w-xl">
                Full-stack applications, client platforms, and data dashboards I’ve built.
              </p>
            </div>

            <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 self-start">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    activeCategory === category
                      ? 'bg-indigo-600 text-white shadow-sm dark:bg-indigo-400 dark:text-zinc-950'
                      : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-indigo-300/70 dark:hover:border-indigo-400/30 transition-all duration-300 overflow-hidden flex flex-col shadow-sm"
            >
              <div className="relative h-48 overflow-hidden bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200/70 dark:border-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
                  {project.category}
                </span>

                {project.featured && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-indigo-600 text-white dark:bg-indigo-400 dark:text-zinc-950">
                    <Sparkles className="w-3 h-3" />
                    Featured
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
                >
                  View Project
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProjectHero;
