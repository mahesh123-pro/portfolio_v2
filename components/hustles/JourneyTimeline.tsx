"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Code2, Lightbulb, Network, PenTool, Rocket, Search, TrendingUp } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { journeySteps } from "@/lib/data/hustles";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

const iconMap = { Code2, Lightbulb, Network, PenTool, Rocket, Search, TrendingUp } as const;

const TOTAL = String(journeySteps.length).padStart(2, "0");

/**
 * The rail fills in step with scroll position rather than firing once on entry.
 *
 * This was one of only two GSAP tweens on the site; carrying GSAP +
 * ScrollTrigger for two scrubs was poor value once `useScroll` covers the same
 * ground. It also drops a real bug: ScrollTrigger measures on `load`, which
 * never fires on a client-side navigation, so reaching this page from a link
 * left the rail pinned at one end until something forced a refresh.
 *
 * The seven per-stage hues (--journey-1..7) are gone. They were seven mixes of
 * the accent against --muted, which on a monochrome page produced seven
 * near-identical blue-greys — a colour scale nobody could read as a scale. The
 * progression is carried by the rail filling behind the steps instead, which is
 * what actually communicates "you are four stages in".
 */
export default function JourneyTimeline() {
  const root = useRef<HTMLDivElement>(null);

  // Matches the old trigger window: starts as the section's top passes 70% down
  // the viewport, completes as its bottom passes 75%.
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start 0.7", "end 0.75"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="journey" className="section section-alt">
      <div className="shell">
        <SectionHeading
          eyebrow="Startup Journey"
          index="03"
          title="The loop every build runs through"
          description="Idea to scale, seven stages. Nothing skips a step — the ones that did are the ones that didn't ship."
        />

        <div ref={root} className="relative mt-14">
          {/* Rail. The track is static; the fill is what scroll scrubs. It is
              positioned against this wrapper rather than the list so it spans
              every row, and it moves to the centre from lg where the cards
              start alternating. */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-y-2 left-[19px] w-px bg-[var(--rule)] sm:left-[27px] lg:left-1/2 lg:-translate-x-1/2"
          />
          <motion.span
            aria-hidden
            style={{ scaleY }}
            className="pointer-events-none absolute inset-y-2 left-[19px] w-px origin-top bg-[var(--foreground)] motion-reduce:scale-y-100 sm:left-[27px] lg:left-1/2 lg:-translate-x-1/2"
          />

          <ol className="flex flex-col gap-8 sm:gap-10 lg:gap-4">
            {journeySteps.map((step, i) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap] ?? Lightbulb;
              const right = i % 2 === 1;

              return (
                <li
                  key={step.step}
                  // Each step owns a single-row grid, so the node and the card
                  // are always paired on the same line. Auto-placement across a
                  // shared parent grid could not guarantee that once the cards
                  // start alternating columns.
                  className="hl-group grid grid-cols-[2.5rem_1fr] items-start gap-x-4 sm:grid-cols-[3.5rem_1fr] sm:gap-x-6 lg:grid-cols-[1fr_5rem_1fr] lg:gap-x-0"
                >
                  {/* Node on the rail */}
                  <div className="col-start-1 row-start-1 flex justify-start pt-1 lg:col-start-2 lg:justify-center">
                    <span
                      className="hl-tile grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--rule-strong)] bg-[var(--background)] text-[var(--muted)] sm:h-[54px] sm:w-[54px]"
                      aria-hidden
                    >
                      <Icon size={18} />
                    </span>
                  </div>

                  {/* Card */}
                  <motion.div
                    // Rise only, no horizontal offset: below lg every card sits
                    // in the same column, so a side-dependent slide would have
                    // them entering from two directions on one rail.
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.55,
                      delay: Math.min(i * 0.05, 0.25),
                      ease: EASE_REVEAL,
                    }}
                    className={cn(
                      "col-start-2 row-start-1",
                      right ? "lg:col-start-3 lg:pl-10" : "lg:col-start-1 lg:pr-10"
                    )}
                  >
                    <div className="surface hl-lift relative overflow-hidden p-5 sm:p-6">
                      {/* Ghost numeral — the step number as a watermark rather
                          than another line of text competing with the title. */}
                      <span
                        aria-hidden
                        className={cn(
                          "index pointer-events-none absolute -top-4 text-[5.5rem] leading-none opacity-40",
                          right ? "right-4" : "right-4 lg:left-4 lg:right-auto"
                        )}
                      >
                        {step.step}
                      </span>

                      <div
                        className={cn(
                          "relative flex flex-wrap items-center gap-x-3 gap-y-1.5",
                          !right && "lg:justify-end"
                        )}
                      >
                        <span className="chip">{step.phase}</span>
                        <span className="index tabular-nums">
                          Stage {step.step} / {TOTAL}
                        </span>
                      </div>

                      <h3
                        className={cn(
                          "display-3 relative mt-3 text-xl sm:text-2xl",
                          !right && "lg:text-right"
                        )}
                      >
                        {step.title}
                      </h3>

                      {/* Body copy stays left-aligned on both sides — mirroring
                          it to ragged-left costs more legibility than the
                          symmetry is worth. */}
                      <p className="relative mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                        {step.description}
                      </p>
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
