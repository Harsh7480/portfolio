import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ChromaGrid from "../ui/ChromaGrid";

const projects = [
  {
    category: "AI & Full Stack",
    title: "Gemini Clone",
    description:
      "Built a Gemini clone using the MERN stack as part of industrial training, focusing on AI-driven chat capabilities and responsive UX.",
    image: "/images/Gemni.png",
    tech: ["MongoDB", "Express.js", "React.js", "Next.js", "API Integration"],
    link: "/projects",
    accent: "#6366f1",
  },
  {
    category: "MERN Healthcare",
    title: "Hospital OPD Website",
    description:
      "Comprehensive OPD website focusing on appointment scheduling, patient management, and seamless user experience.",
    image: "/images/hospital.png",
    tech: ["React", "MongoDB", "Tailwind CSS", "Node.js", "Express.js"],
    link: "/projects",
    accent: "#06b6d4",
  },
  {
    category: "Data Analytics",
    title: "Power BI Dashboard",
    description:
      "Interactive Power BI dashboard visualizing data trends with slicers, KPIs, charts, and custom visuals for real-time insights.",
    image: "/images/dashboard.png",
    tech: ["Power BI", "Excel", "DAX", "Power Query"],
    link: "/projects",
    accent: "#a78bfa",
  },
  {
    category: "Web Platform",
    title: "Digital Marketing Website",
    description:
      "Responsive digital marketing platform featuring SEO optimization, service showcases, and analytics tracking.",
    image: "/images/dgm.png",
    tech: ["HTML5", "CSS3", "JavaScript", "MySQL", "PHP"],
    link: "/projects",
    accent: "#22d3ee",
  },
];

const marqueeItems = [
  "React",
  "Next.js",
  "Node.js",
  "MongoDB",
  "Express",
  "Power BI",
  "Full Stack",
  "UI Engineering",
];

const Work = () => {
  return (
    <section className="relative isolate overflow-hidden border-y border-indigo-200/70 bg-zinc-50 py-24 text-zinc-950 dark:border-indigo-500/10 dark:bg-zinc-950 dark:text-white sm:py-28">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/60 to-zinc-50 dark:from-zinc-950 dark:via-indigo-950/20 dark:to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_8%,rgba(99,102,241,0.16),transparent_34%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_18%,rgba(129,140,248,0.12),transparent_32%)] dark:bg-[radial-gradient(circle_at_88%_18%,rgba(99,102,241,0.14),transparent_32%)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,rgba(24,24,27,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(24,24,27,0.45)_1px,transparent_1px)] [background-size:72px_72px] dark:opacity-[0.05] dark:[background-image:linear-gradient(to_right,rgba(244,242,234,0.45)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,242,234,0.45)_1px,transparent_1px)]" />
        <span
          className="absolute -top-16 right-[-3rem] select-none text-[22vw] font-black leading-none tracking-[-0.08em] text-transparent"
          style={{ WebkitTextStroke: "1px rgba(99, 102, 241, 0.12)" }}
        >
          WORK
        </span>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:flex lg:flex-col">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-300/70 bg-indigo-50 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.28em] text-indigo-700 dark:border-indigo-400/30 dark:bg-indigo-500/10 dark:text-indigo-200">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-300" />
              Selected Work
            </div>

            <h2 className="mt-6 text-5xl font-semibold leading-[0.88] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
              Selected
              <br />
              <span className="text-indigo-600 dark:text-indigo-400">Work.</span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              A focused set of projects where clean interfaces, solid APIs, and real deployment came
              together.
            </p>

            <div className="mt-8 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
              <span>04 case files</span>
              <span className="h-px flex-1 bg-zinc-300 dark:bg-white/10" />
              <span>2024—26</span>
            </div>

            <Link
              href="/projects"
              className="group mt-8 inline-flex self-start items-center gap-2 border-b border-indigo-400/50 pb-1 text-sm font-medium text-indigo-700 transition-colors hover:border-indigo-500 hover:text-zinc-950 dark:border-indigo-400/40 dark:text-indigo-200 dark:hover:border-indigo-200 dark:hover:text-white"
            >
              Explore all projects
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <div className="mt-10 hidden lg:mt-auto lg:block lg:pt-10">
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                <span>Project index</span>
                <span>01—04</span>
              </div>

              <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200 dark:divide-white/10 dark:border-white/10">
                {projects.map((project, index) => (
                  <a
                    key={project.title}
                    href={project.link}
                    className="group flex items-center justify-between gap-3 py-3"
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span className="font-mono text-[10px] text-indigo-500 dark:text-indigo-400">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="truncate text-sm font-medium text-zinc-700 transition-colors group-hover:text-indigo-600 dark:text-zinc-200 dark:group-hover:text-indigo-300">
                        {project.title}
                      </span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-300" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="relative rounded-[32px] border border-zinc-200 bg-white/80 p-3 shadow-[0_40px_100px_-60px_rgba(79,70,229,0.45)] backdrop-blur-xl dark:border-white/10 dark:bg-white/[0.02] dark:shadow-[0_50px_140px_-60px_rgba(0,0,0,0.95)] sm:p-4">
              <div className="flex items-center justify-between px-2 pb-3 pt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                <span>~/selected_work</span>
                <span className="hidden sm:inline">hover to inspect</span>
              </div>

              <ChromaGrid
                items={projects.map((project) => ({
                  image: project.image,
                  title: project.title,
                  subtitle: project.category,
                  description: project.description,
                  tags: project.tech,
                  url: project.link,
                  accent: project.accent,
                }))}
                columns={2}
                minCardWidth={280}
                gap={20}
                radius={320}
                softness={0.55}
                damping={0.45}
                fadeOut={0.6}
                grayscale={1}
                dim={0.12}
                glow={0.55}
                borderGlow={1}
                reveal="spotlight"
                aspectRatio="16 / 10"
                cardRadius={20}
                showInfo
              />
            </div>
          </div>
        </div>

        <div className="mt-10 overflow-hidden border-t border-zinc-200 pt-4 dark:border-white/10">
          <div className="animate-scroll flex min-w-max">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex min-w-max items-center gap-8 pr-8">
                {marqueeItems.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center gap-8 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-500 dark:text-zinc-600"
                  >
                    <span>{item}</span>
                    <span className="text-indigo-500/70 dark:text-indigo-300/60">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
