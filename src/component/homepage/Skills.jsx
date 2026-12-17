import React from "react";
import { Layout, Server, Cpu } from "lucide-react";
import { HexCircuitSvg } from "../backgrounds/SvgBackgrounds";

function Skills() {
    const categories = [
        {
            title: "Frontend & UI",
            accent: "from-indigo-500 to-blue-500",
            icon: <Layout className="w-5 h-5" />,
            items: [
                { name: "React", icon: "/icons/react_icon.png" },
                { name: "Next.js", icon: "/icons/nextjs.png" },
                { name: "TypeScript", icon: "/icons/ts.png" },
                { name: "Javascript", icon: "/icons/JS_icon.svg" },
                { name: "Tailwindcss", icon: "/icons/tailwindcss.svg" },
                { name: "HTML 5", icon: "/icons/html5_icon.svg" },
                { name: "CSS 3", icon: "/icons/css3_icon.svg" },
                { name: "Bootstrap", icon: "/icons/bootstrap.png" },
            ],
        },
        {
            title: "Backend & Databases",
            accent: "from-cyan-500 to-teal-500",
            icon: <Server className="w-5 h-5" />,
            items: [
                { name: "Node.js", icon: "/icons/nodejs.svg" },
                { name: "Express.js", icon: "/icons/express.svg" },
                { name: "MongoDB", icon: "/icons/mongodb.png" },
                { name: "SQL", icon: "/icons/sql.png" },
                { name: "Git", icon: "/icons/git.svg" },
            ],
        },
        {
            title: "Languages & Analytics",
            accent: "from-violet-500 to-purple-500",
            icon: <Cpu className="w-5 h-5" />,
            items: [
                { name: "Java", icon: "/icons/java.svg" },
                { name: "C Programming", icon: "/icons/c.svg" },
                { name: "Power BI", icon: "/icons/powerBI.svg" },
                { name: "AI Tools", icon: "/icons/ai.png" },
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
                    <span className="inline-block text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-1 rounded-full">
                        Skills
                    </span>
                    <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white">
                        Tech Stack &amp; Capabilities
                    </h2>
                    <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                        The languages, frameworks, and tools I use to ship modern applications
                    </p>
                </div>

                {/* Categorized Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
                    {categories.map((cat) => (
                        <div
                            key={cat.title}
                            className="rounded-2xl bg-white/85 dark:bg-zinc-900/75 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800 p-6 shadow-sm hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300"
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
                                        className="group flex items-center gap-2.5 p-2.5 rounded-xl bg-zinc-50/90 dark:bg-zinc-950/60 border border-zinc-200/70 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 hover:-translate-y-0.5 transition-all duration-200"
                                    >
                                        <img
                                            src={skill.icon}
                                            alt={skill.name}
                                            className="w-6 h-6 object-contain flex-shrink-0 transition-transform duration-200 group-hover:scale-110"
                                        />
                                        <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate">
                                            {skill.name}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Infinite Scrolling Tech Marquee */}
                <div
                    className="overflow-hidden py-2"
                    style={{
                        maskImage:
                            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                        WebkitMaskImage:
                            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
                    }}
                >
                    <div className="flex w-max flex-nowrap gap-4 animate-scroll">
                        {duplicatedSkills.map((skill, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/85 dark:bg-zinc-900/80 backdrop-blur-md border border-zinc-200/80 dark:border-zinc-800 shadow-sm"
                            >
                                <img
                                    src={skill.icon}
                                    alt={skill.name}
                                    className="w-5 h-5 object-contain"
                                />
                                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-200 whitespace-nowrap">
                                    {skill.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Skills;
