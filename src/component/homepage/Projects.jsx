import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BackgroundBeams, DotPattern } from "../backgrounds/ShadcnBackgrounds";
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
    </section>
  );
};

export default Work;
