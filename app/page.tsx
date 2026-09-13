import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Capabilities from "@/components/sections/Capabilities";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import SkillsStack from "@/components/sections/SkillsStack";
import SideHustles from "@/components/sections/SideHustles";
import GitHubStats from "@/components/sections/GitHubStats";
import Learning from "@/components/sections/Learning";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Preloader from "@/components/ui/Preloader";

/**
 * Who → how I think → what I've built → the track record → how to work with me.
 *
 * The order here must match lib/sections.ts, which derives the editorial
 * numerals, the nav, and the scroll-spy order from one array. Moving a section
 * means moving its entry there too — but nothing else, and nothing silently
 * desyncs any more.
 *
 * Certifications is no longer a section of its own; it is a credential strip
 * inside Experience, where a reader is already looking at the timeline. CTABand
 * is gone too — the footer's closing statement was making the same ask one
 * screen later.
 */
export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Capabilities />
        <Projects />
        <Experience />
        <SkillsStack />
        <SideHustles />
        <GitHubStats />
        <Learning />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
