import Hero from "@/component/homepage/Hero";
import About from "@/component/homepage/About";
import Skills from "@/component/homepage/Skills";
import Certifications from "@/component/homepage/Certification";
import Work from "@/component/homepage/Projects";
import Experience from "@/component/homepage/Experience";
import Education from "@/component/homepage/Education";
import ContactCta from "@/component/homepage/ContactCta";
import Header from "@/component/Header";
import Footer from "@/component/Footer";
import HashScroll from "@/component/HashScroll";
import Reveal from "@/component/Reveal";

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

      <Reveal delay={80}>
        <ContactCta />
      </Reveal>

      <Footer />
    </div>
  );
}