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
import GitHubStats from "@/components/sections/GitHubStats";
import Learning from "@/components/sections/Learning";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import Preloader from "@/components/ui/Preloader";

export default function Home() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Projects />
        <Testimonials />
        <Process />
        <Achievements />
        <Skills />
        <Experience />
        <Certifications />
        <TechStack />
        <GitHubStats />
        <Learning />
        <CTABand />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
