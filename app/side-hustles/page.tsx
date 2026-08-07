import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import HustlesHero from "@/components/hustles/HustlesHero";
import HustleGrid from "@/components/hustles/HustleGrid";
import RevenueStreams from "@/components/hustles/RevenueStreams";
import JourneyTimeline from "@/components/hustles/JourneyTimeline";
import CurrentFocus from "@/components/hustles/CurrentFocus";
import BuilderStack from "@/components/hustles/BuilderStack";
import FeaturedHustles from "@/components/hustles/FeaturedHustles";
import SkillsGained from "@/components/hustles/SkillsGained";
import GrowthDashboard from "@/components/hustles/GrowthDashboard";
import FutureVision from "@/components/hustles/FutureVision";
import HustleTestimonials from "@/components/hustles/HustleTestimonials";
import HustleCTA from "@/components/hustles/HustleCTA";
import { siteConfig } from "@/lib/config";

const TITLE = "Side Hustles — Building Beyond My 9-5";
const DESCRIPTION =
  "The products, client work, infrastructure and tools I build outside the day job — status, stack, and where each one is headed.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/side-hustles" },
  openGraph: {
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
    url: `${siteConfig.url}/side-hustles`,
    images: [{ url: "/images/shot-prolance.webp", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

// Server shell — the sections below are individually "use client", so only the
// interactive parts ship JS and the page itself stays statically rendered.
// The R3F canvas is behind a dynamic/ssr:false boundary inside HustlesHero.
export default function SideHustlesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Builder narrative: what I run → how it earns → how it gets built →
            what I'm on now → what it's built with → three taken apart → what it
            taught me → the numbers → where it's going → who it was for → talk.
            NOTE: like the homepage, each section's "01/02/…" numeral is a
            hard-coded `index` prop inside that component, not derived from this
            order. Reordering here means editing those literals too. */}
        <HustlesHero />
        <HustleGrid />
        <RevenueStreams />
        <JourneyTimeline />
        <CurrentFocus />
        <BuilderStack />
        <FeaturedHustles />
        <SkillsGained />
        <GrowthDashboard />
        <FutureVision />
        <HustleTestimonials />
        <HustleCTA />
      </main>
      <Footer />
    </>
  );
}
