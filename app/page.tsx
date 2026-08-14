import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import SideHustles from "@/components/sections/SideHustles";
import SkillsStack from "@/components/sections/SkillsStack";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Capabilities from "@/components/sections/Capabilities";
import GitHubStats from "@/components/sections/GitHubStats";
import About from "@/components/sections/About";
import Learning from "@/components/sections/Learning";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABand from "@/components/sections/CTABand";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Preloader from "@/components/ui/Preloader";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        {/* Introduction first: who → work → how it's built → talk. About sits
            directly under the hero so the person is established before the
            evidence, rather than eight sections down.
            Three former sections are merged in — SkillsStack absorbs the old
            Skills/TechStack/Toolbox, Capabilities absorbs Services/Process, and
            GitHubStats absorbs Achievements — because each trio answered one
            question across several screens.

            NOTE: each section's "01/02/…" numeral is a hard-coded `index` prop
            inside that component, NOT derived from this order. Reordering here
            means editing those literals too, or the numbering desyncs. The same
            goes for navLinks in lib/config.ts, which the scroll-spy walks in
            order. */}
        <Hero />
        <About />
        <Projects />
        <SideHustles />
        <SkillsStack />
        <Experience />
        <Certifications />
        <Capabilities />
        <GitHubStats />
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
