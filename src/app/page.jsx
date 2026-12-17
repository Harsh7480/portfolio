import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Hero from "@/component/homepage/Hero";
import About from "@/component/homepage/About";
import Skills from "@/component/homepage/Skills";
import Certifications from "@/component/homepage/Certification";
import Work from "@/component/homepage/Projects";
import Experience from "@/component/homepage/Experience";
import Education from "@/component/homepage/Education";
import Header from "@/component/Header";
import Footer from "@/component/Footer";
import HashScroll from "@/component/HashScroll";
import Reveal from "@/component/Reveal";
import { RetroGrid, Spotlight } from "@/component/backgrounds/ShadcnBackgrounds";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 overflow-x-hidden">
      <HashScroll />
      <Header />
      <Hero />

      <Reveal>
        <section id="about" className="scroll-mt-24">
          <About />
        </section>
      </Reveal>

      <Reveal>
        <Experience />
      </Reveal>

      <Reveal>
        <Skills />
      </Reveal>

      <Reveal>
        <Work />
      </Reveal>

      <Reveal>
        <section id="education" className="scroll-mt-24">
          <Education />
        </section>
      </Reveal>

      <Reveal>
        <Certifications />
      </Reveal>

      {/* Modern Shadcn RetroGrid CTA Card */}
      <Reveal delay={80}>
        <section className="px-6 pb-20 pt-4">
          <div className="max-w-6xl mx-auto">
            <div className="relative rounded-2xl p-8 sm:p-12 md:p-14 overflow-hidden bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <Spotlight />
              <RetroGrid />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left max-w-xl">
                  <span className="inline-block text-xs font-mono uppercase tracking-widest text-zinc-600 dark:text-zinc-400 bg-white/80 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 px-3 py-1 rounded-full mb-4">
                    Available for opportunities
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-950 dark:text-white leading-tight">
                    Let’s build something meaningful together.
                  </h2>

                  <p className="mt-3 text-zinc-600 dark:text-zinc-400 text-sm sm:text-base">
                    Open to full-time software engineering roles, freelance builds, and collaborations.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 font-medium px-6 py-3.5 text-sm hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors shadow-sm"
                  >
                    Get in Touch
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Footer />
    </div>
  );
}
