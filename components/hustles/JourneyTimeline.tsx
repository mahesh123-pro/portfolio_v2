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

const TOTAL = String(journeySteps.length).padStart(2, "0");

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
      <div className="aurora" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Startup Journey"
          index="03"
          title="The loop every build runs through"
          description="Idea to scale, seven stages. Nothing skips a step — the ones that did are the ones that didn't ship."
        />

        <div ref={root} className="relative">
          {/* Rail. The track is static; the gradient fill is what GSAP scrubs.
              It is positioned against this wrapper rather than the list so it
              spans every row, and it moves to the centre from lg where the
              cards start alternating. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-2 left-[19px] w-px bg-[var(--rule)] sm:left-[27px] lg:left-1/2 lg:-translate-x-1/2"
          />
          <span
            ref={line}
            aria-hidden
            className="pointer-events-none absolute inset-y-2 left-[19px] w-px origin-top bg-gradient-to-b from-[var(--primary-soft)] via-[var(--electric)] to-[var(--cyan)] motion-reduce:scale-y-100 sm:left-[27px] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="flex flex-col gap-8 sm:gap-10 lg:gap-4">
            {journeySteps.map((step, i) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap] ?? Lightbulb;
              const right = i % 2 === 1;

              return (
                <li
                  key={step.step}
                  // The accent lives in globals.css (--journey-1..7) rather
                  // than the data file because it needs a light-theme
                  // counterpart to stay readable on the badge.
                  style={{ ["--stage" as string]: `var(--journey-${i + 1})` }}
                  // Each step owns a single-row grid, so the node and the card
                  // are always paired on the same line. Auto-placement across a
                  // shared parent grid could not guarantee that once the cards
                  // start alternating columns.
                  className="group grid grid-cols-[2.5rem_1fr] items-start gap-x-4 sm:grid-cols-[3.5rem_1fr] sm:gap-x-6 lg:grid-cols-[1fr_5rem_1fr] lg:gap-x-0"
                >
                  {/* Node on the rail */}
                  <div className="col-start-1 row-start-1 flex justify-start pt-1 lg:col-start-2 lg:justify-center">
                    <span
                      className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--rule)] bg-[var(--background)] text-[var(--muted)] transition-all duration-300 group-hover:scale-110 group-hover:border-[var(--stage)] group-hover:text-[var(--stage)] group-hover:shadow-[0_0_24px_-4px_var(--stage)] sm:h-[54px] sm:w-[54px]"
                      aria-hidden
                    >
                      <Icon size={18} />
                      <span className="absolute inset-0 -z-10 rounded-full bg-[var(--stage)] opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-30" />
                    </span>
                  </div>

                  {/* Card */}
                  <motion.div
                    // Rise only, no horizontal offset: below lg every card sits
                    // in the same column, so a side-dependent slide would have
                    // them entering from two directions on one rail.
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(i * 0.05, 0.25),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={
                      right
                        ? "col-start-2 row-start-1 lg:col-start-3 lg:pl-10"
                        : "col-start-2 row-start-1 lg:col-start-1 lg:pr-10"
                    }
                  >
                    <div className="glass gradient-border relative overflow-hidden rounded-2xl p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_0_44px_-14px_var(--stage)] sm:p-6">
                      {/* Ghost numeral — the step number as a watermark rather
                          than another line of text competing with the title. */}
                      <span
                        aria-hidden
                        className={`index pointer-events-none absolute -top-4 text-[5.5rem] leading-none opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${
                          right ? "right-4" : "right-4 lg:left-4 lg:right-auto"
                        }`}
                      >
                        {step.step}
                      </span>

                      <div
                        className={`relative flex flex-wrap items-center gap-x-3 gap-y-1.5 ${
                          right ? "" : "lg:justify-end"
                        }`}
                      >
                        <span className="rounded-full bg-[color-mix(in_srgb,var(--stage)_14%,transparent)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--stage)]">
                          {step.phase}
                        </span>
                        <span className="label !text-[10px]">
                          Stage {step.step} / {TOTAL}
                        </span>
                      </div>

                      <h3
                        className={`display relative mt-3 text-xl sm:text-2xl ${
                          right ? "" : "lg:text-right"
                        }`}
                      >
                        {step.title}
                      </h3>

                      {/* Body copy stays left-aligned on both sides — mirroring
                          it to ragged-left costs more legibility than the
                          symmetry is worth. */}
                      <p className="relative mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                        {step.description}
                      </p>

                      <span
                        aria-hidden
                        className={`mt-5 block h-px w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--stage)] to-transparent transition-transform duration-500 group-hover:scale-x-100 ${
                          right ? "" : "lg:origin-right lg:bg-gradient-to-l"
                        }`}
                      />
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
