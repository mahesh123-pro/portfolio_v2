import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Skills from "@/components/sections/Skills";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import CTABand from "@/components/sections/CTABand";
import Achievements from "@/components/sections/Achievements";
import Certifications from "@/components/sections/Certifications";
import TechStack from "@/components/sections/TechStack";
import Toolbox from "@/components/sections/Toolbox";
import GitHubStats from "@/components/sections/GitHubStats";
import Learning from "@/components/sections/Learning";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Preloader from "@/components/ui/Preloader";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        {/* Proof-first order for a recruiter: identity → work → skills →
            credentials → history → tooling → how I work → questions → contact.
            NOTE: each section's "01/02/…" numeral is a hard-coded `index` prop
            inside that component, NOT derived from this order. Reordering here
            means editing those literals too, or the numbering desyncs. */}
        <Hero />
        <About />
        <Projects />
        <Skills />
        <TechStack />
        <Certifications />
        <Experience />
        <Achievements />
        <GitHubStats />
        <Toolbox />
        <Services />
        <Process />
        <Learning />
        <Testimonials />
        <FAQ />
        <CTABand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
