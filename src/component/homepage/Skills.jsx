import React from "react";
import { Layout, Server, Cpu } from "lucide-react";
import { HexCircuitSvg } from "../backgrounds/SvgBackgrounds";
import SpotlightCard from "../ui/SpotlightCard";

function Skills() {
    const categories = [
        {
            title: "Frontend & UI",
            accent: "from-indigo-500 to-blue-500",
            glow: "rgba(99,102,241,0.18)",
            icon: <Layout className="w-5 h-5" />,
            items: [
                { name: "React", icon: "/icons/react_icon.png", note: "Component-based UI library for interactive interfaces." },
                { name: "Next.js", icon: "/icons/nextjs.png", note: "React framework for fast, SEO-friendly web apps." },
                { name: "TypeScript", icon: "/icons/ts.png", note: "Typed JavaScript for safer, scalable code." },
                { name: "Javascript", icon: "/icons/JS_icon.svg", note: "Core language for dynamic web behavior." },
                { name: "Tailwindcss", icon: "/icons/tailwindcss.svg", note: "Utility-first CSS for rapid, consistent styling." },
                { name: "HTML 5", icon: "/icons/html5_icon.svg", note: "Semantic markup for structured web content." },
                { name: "CSS 3", icon: "/icons/css3_icon.svg", note: "Modern styling, layouts, and responsive design." },
                { name: "Bootstrap", icon: "/icons/bootstrap.png", note: "Responsive UI components and grid system." },
            ],
        },
        {
            title: "Backend & Databases",
            accent: "from-cyan-500 to-teal-500",
            glow: "rgba(6,182,212,0.18)",
            icon: <Server className="w-5 h-5" />,
            items: [
                { name: "Node.js", icon: "/icons/nodejs.svg", note: "JavaScript runtime for backend services." },
                { name: "Express.js", icon: "/icons/express.svg", note: "Minimal framework for building REST APIs." },
                { name: "MongoDB", icon: "/icons/mongodb.png", note: "NoSQL database for flexible data models." },
                { name: "SQL", icon: "/icons/sql.png", note: "Querying and managing relational databases." },
                { name: "Git", icon: "/icons/git.svg", note: "Version control for tracking and collaboration." },
            ],
        },
        {
            title: "Languages & Analytics",
            accent: "from-violet-500 to-purple-500",
            glow: "rgba(139,92,246,0.18)",
            icon: <Cpu className="w-5 h-5" />,
            items: [
                { name: "Java", icon: "/icons/java.svg", note: "Object-oriented language for robust applications." },
                { name: "C Programming", icon: "/icons/c.svg", note: "Low-level language for strong programming fundamentals." },
                { name: "Power BI", icon: "/icons/powerBI.svg", note: "Interactive dashboards and data visualization." },
                { name: "AI Tools", icon: "/icons/ai.png", note: "AI-powered tools to speed up development workflows." },
            ],
        },
    ];

    const allSkills = categories.flatMap((cat) => cat.items);
    const duplicatedSkills = [...allSkills, ...allSkills];

    return (
        <section className="relative py-20 overflow-hidden border-b border-zinc-200/70 dark:border-zinc-800/70">
            <HexCircuitSvg />

            <div className="relative max-w-6xl mx-auto px-6">
                {/* Heading */}
                <div className="text-center mb-14">
                    <span className="inline-block text-sm font-mono text-indigo-600 dark:text-indigo-400">
                        {"// skills"}
                    </span>
                    <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                        Tech Stack &amp; <span className="text-indigo-600 dark:text-indigo-400">Capabilities</span>
                    </h2>
                    <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                        The languages, frameworks, and tools I use to ship modern applications
                    </p>
                </div>

                {/* Categorized Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
                    {categories.map((cat) => (
                        <SpotlightCard
                            key={cat.title}
                            color={cat.glow}
                            className="!overflow-visible rounded-3xl bg-white dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800 p-6 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-300"
                        >
                            <div className="flex items-center gap-3 mb-5">
                                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.accent} text-white flex items-center justify-center shadow-md`}>
                                    {cat.icon}
                                </div>
                                <h3 className="text-lg font-bold text-zinc-950 dark:text-white">
                                    {cat.title}
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5">
                                {cat.items.map((skill) => (
                                    <div
                                        key={skill.name}
                                        title={skill.note}
                                        className="group relative flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-50/90 dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-zinc-800 hover:z-30 hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-0.5 transition-all duration-200"
                                    >
                                        <img
                                            src={skill.icon}
                                            alt={skill.name}
                                            width={24}
                                            height={24}
                                            loading="lazy"
                                            className="w-6 h-6 object-contain flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                                        />
                                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate">
                                            {skill.name}
                                        </span>
                                        <div className="pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 z-30 w-44 -translate-x-1/2 rounded-lg border border-zinc-200 bg-white px-2.5 py-2 text-[11px] leading-snug text-zinc-700 opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
                                            {skill.note}
                                            <span className="absolute left-1/2 top-full -translate-x-1/2 border-[5px] border-transparent border-t-white dark:border-t-zinc-900" />
                                            <span className="absolute left-1/2 top-full -mt-px -translate-x-1/2 border-[4px] border-transparent border-t-white dark:border-t-zinc-900" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </SpotlightCard>
                    ))}
                </div>

                {/* Infinite Scrolling Tech Marquee */}
                <div
                    className="group/marquee overflow-hidden py-2"
                    style={{
                        maskImage:
                            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                        WebkitMaskImage:
                            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                    }}
                >
                    <div className="flex w-max flex-nowrap gap-4 animate-scroll motion-reduce:animate-none group-hover/marquee:[animation-play-state:paused]">
                        {duplicatedSkills.map((skill, index) => {
                            const isCopy = index >= allSkills.length;
                            return (
                                <div
                                    key={index}
                                    aria-hidden={isCopy || undefined}
                                    className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 shadow-sm"
                                >
                                    <img
                                        src={skill.icon}
                                        alt={isCopy ? "" : skill.name}
                                        width={20}
                                        height={20}
                                        loading="lazy"
                                        className="w-5 h-5 object-contain"
                                    />
                                    <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap">
                                        {skill.name}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;