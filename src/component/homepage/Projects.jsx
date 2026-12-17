import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BackgroundBeams, DotPattern } from "../backgrounds/ShadcnBackgrounds";

const projects = [
  {
    category: "AI & Full Stack",
    title: "Gemini Clone",
    description:
      "Built a Gemini clone using the MERN stack as part of industrial training, focusing on AI-driven chat capabilities and responsive UX.",
    image: "/images/Gemni.png",
    tech: ["MongoDB", "Express.js", "React.js", "Next.js", "API Integration"],
    link: "/projects",
  },
  {
    category: "MERN Healthcare",
    title: "Hospital OPD Website",
    description:
      "Comprehensive OPD website focusing on appointment scheduling, patient management, and seamless user experience.",
    image: "/images/hospital.png",
    tech: ["React", "MongoDB", "Tailwind CSS", "Node.js", "Express.js"],
    link: "/projects",
  },
  {
    category: "Data Analytics",
    title: "Power BI Dashboard",
    description:
      "Interactive Power BI dashboard visualizing data trends with slicers, KPIs, charts, and custom visuals for real-time insights.",
    image: "/images/dashboard.png",
    tech: ["Power BI", "Excel", "DAX", "Power Query"],
    link: "/projects",
  },
  {
    category: "Web Platform",
    title: "Digital Marketing Website",
    description:
      "Responsive digital marketing platform featuring SEO optimization, service showcases, and analytics tracking.",
    image: "/images/dgm.png",
    tech: ["HTML5", "CSS3", "JavaScript", "MySQL", "PHP"],
    link: "/projects",
  },
];

const Work = () => {
  return (
    <section className="relative overflow-hidden py-20 border-b border-zinc-200/70 dark:border-zinc-800/70">
      <DotPattern />
      <BackgroundBeams />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 rounded-full">
              Selected Work
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
              Featured Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors"
          >
            All projects
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Modern 2x2 Bento Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects.map((project, index) => (
            <Link
              key={index}
              href={project.link}
              className="group rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 overflow-hidden hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 flex flex-col"
            >
              <div className="relative h-52 overflow-hidden bg-zinc-100 dark:bg-zinc-950 border-b border-zinc-200/70 dark:border-zinc-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/90 dark:bg-zinc-950/85 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 text-[11px] font-mono text-zinc-700 dark:text-zinc-300">
                  {project.category}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-lg font-semibold text-zinc-950 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0 mt-1" />
                </div>

                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                <div className="mt-auto pt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-zinc-100 dark:bg-zinc-800/90 text-zinc-700 dark:text-zinc-300 border border-zinc-200/60 dark:border-zinc-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
