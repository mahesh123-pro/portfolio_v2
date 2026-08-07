"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Lightbulb,
  Network,
  PenTool,
  Rocket,
  Search,
  TrendingUp,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { journeySteps } from "@/lib/data/hustles";

const iconMap = { Code2, Lightbulb, Network, PenTool, Rocket, Search, TrendingUp } as const;

// One of only two GSAP tweens on the site (the other is FutureVision). Both are
// scrub-linked to scroll position, which is the thing Framer's trigger-once
// whileInView model genuinely can't express. Everything else stays Framer.
//
// GSAP + ScrollTrigger are already registered and synced to Lenis in
// components/providers/LenisProvider.tsx — no extra wiring needed here.
export default function JourneyTimeline() {
  const root = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "bottom 75%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        }
      );
    }, root);

    // GSAP auto-refreshes on window `load`, which covers a cold page load. It
    // does NOT fire when this page is reached by client-side navigation — the
    // trigger then measures a layout that images above it are still settling,
    // and the rail can end up pinned at either end of its range.
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section id="journey" className="section-pad section-alt relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Startup Journey"
          index="03"
          title="The loop every build runs through"
          description="Idea to scale, seven stages. Nothing skips a step — the ones that did are the ones that didn't ship."
        />

        <div ref={root} className="relative pl-12 sm:pl-16">
          {/* Rail. The track is static; the gradient fill is what GSAP scrubs. */}
          <span
            aria-hidden
            className="absolute bottom-0 left-[19px] top-2 w-px bg-[var(--rule)] sm:left-[27px]"
          />
          <span
            ref={line}
            aria-hidden
            className="absolute bottom-0 left-[19px] top-2 w-px origin-top bg-gradient-to-b from-[var(--primary)] via-[var(--electric)] to-[var(--cyan)] motion-reduce:scale-y-100 sm:left-[27px]"
          />

          <ol className="flex flex-col gap-10 sm:gap-12">
            {journeySteps.map((step, i) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap] ?? Lightbulb;
              return (
                <motion.li
                  key={step.step}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(i * 0.05, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative"
                >
                  {/* Node sits on the rail */}
                  <span className="absolute -left-12 top-0 grid h-10 w-10 place-items-center rounded-full border border-[var(--rule)] bg-[var(--background)] text-[var(--primary-soft)] transition-all duration-300 group-hover:border-[var(--primary-soft)] group-hover:shadow-[0_0_20px_-4px_var(--glow-primary)] sm:-left-16 sm:h-[54px] sm:w-[54px]">
                    <Icon size={18} aria-hidden />
                  </span>

                  <div className="flex items-baseline gap-3">
                    <span className="index text-2xl sm:text-3xl" aria-hidden>
                      {step.step}
                    </span>
                    <h3 className="display text-lg sm:text-xl">{step.title}</h3>
                  </div>

                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
                    {step.description}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
