"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Mail, RotateCw } from "lucide-react";

const d = (s) => ({ "--d": s });

// Code shown in the editor. Each part is [colorClass, text].
const CODE = [
    { y: 204, n: 39, t: "1.2s", d: "0.6s", parts: [["k", "const"], ["p", " route = ["], ["s", '"code"'], ["p", ", "], ["s", '"test"'], ["p", ", "], ["s", '"ship"'], ["p", "];"]] },
    { y: 226, n: 27, t: "0.9s", d: "1.9s", parts: [["k", "for"], ["p", " ("], ["k", "const"], ["p", " step "], ["k", "of"], ["p", " route) {"]] },
    { y: 248, n: 18, t: "0.6s", d: "2.9s", parts: [["k", "  await"], ["p", " run(step);"]] },
    { y: 270, n: 1, t: "0.1s", d: "3.6s", parts: [["p", "}"]] },
    { y: 292, n: 24, t: "0.8s", d: "3.8s", parts: [["p", "deploy({ to: "], ["s", '"coast"'], ["p", " });"]] },
    { y: 314, n: 18, t: "0.6s", d: "4.8s", parts: [["c", "// last light on ✓"]] },
];

const NAV = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
];

const linkCls =
    "text-sm text-zinc-300 hover:text-indigo-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-indigo-400";
const iconCls =
    "p-2.5 rounded-lg border border-zinc-800 text-zinc-300 hover:text-indigo-300 hover:border-indigo-400/60 hover:bg-zinc-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400";

const CSS = `
.hj-name{font-family:var(--font-unbounded),"Arial Black",system-ui,sans-serif;font-weight:700;fill:#f4f4f5;font-size:140px}
.hj-play .hj-name{animation:hj-name-reveal 1.2s cubic-bezier(.22,1,.36,1) both}
.hj-lbl{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:15px;letter-spacing:.28em;fill:#a2a79b}
.hj-code{font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;white-space:pre}
.hj-k{fill:#818cf8}.hj-s{fill:#6366f1}.hj-c{fill:#52525b}.hj-p{fill:#f4f4f5}.hj-n{fill:#4a4e46}
.hj-dr{stroke-dasharray:1;stroke-dashoffset:0}
.hj-play .hj-dr{animation:hj-dr 2s ease-out both;animation-delay:var(--d,0s)}
.hj-play .hj-pop{animation:hj-pop .8s ease-out both;animation-delay:var(--d,1.5s)}
.hj-play .hj-ty{animation:hj-ty var(--t) steps(var(--n)) both;animation-delay:var(--d)}
.hj-cur{animation:hj-blink 1s steps(1) infinite}
.hj-boat{animation:hj-bob 4s ease-in-out infinite}
@keyframes hj-dr{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes hj-pop{from{opacity:0}to{opacity:1}}
@keyframes hj-ty{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes hj-name-reveal{from{opacity:0;transform:translateY(18px);clip-path:inset(0 100% 0 0)}to{opacity:1;transform:translateY(0);clip-path:inset(0 0 0 0)}}
@keyframes hj-blink{50%{opacity:0}}
@keyframes hj-bob{50%{transform:translateY(-3px)}}
.hj-rot:hover svg{transform:rotate(-180deg)}
@media (prefers-reduced-motion:reduce){.hj-play .hj-dr,.hj-play .hj-pop,.hj-play .hj-ty,.hj-play .hj-name,.hj-boat,.hj-cur{animation:none!important}}
`;

function Scene({ playKey }) {
    return (
        <svg
            key={playKey}
            className="hj-play block w-full h-auto overflow-visible"
            viewBox="0 0 1900 560"
            role="img"
            aria-label="Harsh Jaiswal. A line-art journey from code to a lighthouse, a sailboat and a ship."
        >
            <text className="hj-name" x="52" y="118" textLength="1796" lengthAdjust="spacingAndGlyphs">
                HARSH JAISWAL
            </text>

            <g fill="none" strokeWidth="1.5">
                {/* ground: code, climb to the cliff, sea */}
                <path className="hj-dr" pathLength="1" style={d("0s")} stroke="#818cf8" strokeWidth="2"
                    d="M36 462H540Q568 462 600 430L700 350L790 300H910L985 462H1855" />

                {/* code editor */}
                <rect className="hj-pop" style={d(".1s")} x="40" y="150" width="340" height="190" rx="6" stroke="#52525b" />
                <path className="hj-pop" style={d(".1s")} d="M40 178H380" stroke="#52525b" />
                <circle className="hj-pop" style={d(".1s")} cx="56" cy="164" r="3.5" stroke="#e0a63a" />
                <circle className="hj-pop" style={d(".1s")} cx="69" cy="164" r="3.5" stroke="#818cf8" />
                <circle className="hj-pop" style={d(".1s")} cx="82" cy="164" r="3.5" stroke="#6366f1" />

                {/* code brackets */}
                <path className="hj-dr" pathLength="1" style={d(".2s")} stroke="#6366f1"
                    d="M90 395L58 422L90 450M131 380L111 462M152 395L185 422L152 450" />

                {/* graph */}
                <path className="hj-dr" pathLength="1" style={d(".5s")} stroke="#6366f1"
                    d="M430 325L397 367L477 367ZM397 367L351 421L425 430L477 367L518 424L425 430M285 421H570" />

                {/* lighthouse + beams */}
                <path className="hj-dr" pathLength="1" style={d("1.4s")} stroke="#f4f4f5"
                    d="M838 300L844 230H856L862 300ZM840 222H860V230H840ZM844 208H856V222H844ZM842 208L850 196L858 208M844 260H856M841 280H859" />
                <path className="hj-pop" stroke="#818cf8" strokeOpacity=".45"
                    d="M850 215L690 176M850 215L690 254M850 215L1010 176M850 215L1010 254" />

                {/* moon, waves, rocks, buoy */}
                <circle className="hj-pop" style={d("1.8s")} cx="1090" cy="250" r="25" stroke="#52525b" />
                <path className="hj-dr" pathLength="1" style={d("1.6s")} stroke="#6366f1"
                    d="M1040 484q18-12 36 0t36 0 36 0 36 0 36 0 36 0 36 0M1100 504q18-12 36 0t36 0 36 0 36 0 36 0M1180 524h120" />
                <path className="hj-dr" pathLength="1" style={d("1.5s")} stroke="#52525b"
                    d="M985 462L1010 440L1040 462M1020 462L1038 448L1060 462" />
                <path className="hj-dr" pathLength="1" style={d("1.9s")} stroke="#818cf8"
                    d="M1560 462V430M1548 462Q1560 434 1572 462" />
            </g>

            {/* sailboat */}
            <g className="hj-boat hj-pop" style={d("1.9s")} fill="none" stroke="#f4f4f5" strokeWidth="1.5">
                <path d="M1262 448H1366L1350 466H1278ZM1312 448V368M1312 376L1352 440H1312ZM1306 388L1272 440H1306Z" />
            </g>

            {/* ship */}
            <g className="hj-pop" style={d("2.2s")} fill="none" stroke="#f4f4f5" strokeWidth="1.5">
                <path d="M1620 428H1830L1800 462H1650ZM1680 428V394H1760V428ZM1708 394V366H1732V394ZM1708 376H1732M1694 410H1706M1716 410H1728M1738 410H1750M1700 440H1780" />
            </g>

            {/* graph nodes + end dot */}
            <g className="hj-pop" style={d(".9s")} fill="#09090b" stroke="#6366f1" strokeWidth="1.5">
                <circle cx="430" cy="325" r="5" /><circle cx="397" cy="367" r="5" /><circle cx="477" cy="367" r="5" />
                <circle cx="351" cy="421" r="5" /><circle cx="425" cy="430" r="5" /><circle cx="518" cy="424" r="5" />
            </g>
            <circle className="hj-pop" style={d("2s")} cx="1855" cy="462" r="5" fill="#818cf8" />
            <text className="hj-lbl" x="380" y="500">CODE / GIT / DEPLOY</text>

            {/* typed code */}
            <g className="hj-code">
                <text className="hj-pop" style={{ ...d(".1s"), fontSize: 12 }} fill="#a2a79b" x="150" y="168">ship.js</text>
                {CODE.map((_, i) => (
                    <text key={i} className="hj-n" x="52" y={204 + i * 22}>{i + 1}</text>
                ))}
                {CODE.map((line) => (
                    <text
                        key={line.y}
                        className="hj-ty"
                        style={{ "--t": line.t, "--n": line.n, "--d": line.d }}
                        x="72"
                        y={line.y}
                    >
                        {line.parts.map(([cls, text], j) => (
                            <tspan key={j} className={`hj-${cls}`}>{text}</tspan>
                        ))}
                    </text>
                ))}
                <g className="hj-pop" style={d("5.6s")}>
                    <rect className="hj-cur" x="214" y="302" width="8" height="15" fill="#818cf8" />
                </g>
            </g>
        </svg>
    );
}

function Footer() {
    const pathname = usePathname();
    const [playKey, setPlayKey] = useState(0);
    const sceneRef = useRef(null);

    useEffect(() => {
        const el = sceneRef.current;
        if (!el || typeof IntersectionObserver === "undefined") return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setPlayKey((k) => k + 1);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <footer className="bg-[#09090b] text-[#f4f4f5] border-t border-zinc-800/80 pt-10 pb-6">
            <style>{CSS}</style>

            {/* Footer content */}
            <div className="max-w-6xl mx-auto px-6 flex flex-col gap-6">
                <div className="flex items-center justify-center md:justify-start">
                    <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6">
                        {NAV.map(({ href, label }) => (
                            <Link
                                key={href}
                                href={href}
                                aria-current={pathname === href ? "page" : undefined}
                                className={`${linkCls} ${pathname === href ? "text-indigo-300" : ""}`}
                            >
                                {label}
                            </Link>
                        ))}
                        <a
                            href="/Harsh_Jaiswal.pdf"
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className={linkCls}
                        >
                            Resume
                        </a>
                    </nav>

                </div>

                <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-t border-zinc-800/80 pt-6">
                    <p className="font-mono text-xs text-zinc-400 text-center md:text-left">
                        <span className="font-semibold text-white">Harsh Jaiswal</span>
                        <span className="mx-2 text-zinc-700">·</span>
                        jaiswalharsh351@gmail.com · +91 7480870953
                    </p>

                    <div className="flex items-center gap-2">
                        {/* <a
                            href="https://github.com/Harsh7480"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className={iconCls}
                        >
                            <Github className="w-4 h-4" />
                        </a> */}
                        <a
                            href="https://github.com/Harsh162"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className={iconCls}
                        >
                            <Github className="w-4 h-4" />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/harsh-jaiswal-294940202/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className={iconCls}
                        >
                            <Linkedin className="w-4 h-4" />
                        </a>
                        <a href="mailto:jaiswalharsh351@gmail.com" aria-label="Email" className={iconCls}>
                            <Mail className="w-4 h-4" />
                        </a>
                    </div>
                </div>
            </div>

            {/* Animated scene at the very bottom */}
            <div ref={sceneRef} className="px-[2vw] mt-10">
                <Scene playKey={playKey} />
            </div>

            <div className="flex justify-start px-[2vw] mt-2">
                <button
                    type="button"
                    onClick={() => setPlayKey((k) => k + 1)}
                    className="hj-rot font-mono text-sm inline-flex items-center gap-2 text-[#f4f4f5] hover:text-indigo-300 transition-colors rounded-md px-2 py-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-400"
                >
                    <RotateCw className="w-4 h-4 transition-transform duration-500" />
                    Replay the journey
                </button>
            </div>
        </footer>
    );
}

export default Footer;