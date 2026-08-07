"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { roadmap } from "@/lib/data/hustles";

// The second (and last) GSAP tween on the site — see JourneyTimeline.tsx for
// why these two are GSAP and everything else is Framer.
export default function FutureVision() {
  const root = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top 75%",
          end: "bottom 85%",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(rail.current, { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      // Milestones default to lit in CSS, so a reduced-motion visitor (who never
      // reaches this code) sees the finished state rather than a dark rail.
      tl.fromTo(
        ".roadmap-dot",
        { opacity: 0.2, scale: 0.7 },
        { opacity: 1, scale: 1, ease: "none", stagger: 0.12 },
        0
      );
    }, root);

    // See JourneyTimeline.tsx — client-side navigation misses GSAP's automatic
    // refresh-on-load, leaving the trigger measured against unsettled layout.
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);

  return (
    <section id="future-vision" className="section-pad relative overflow-hidden">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Future Vision"
          index="09"
          title="Where this is going"
          description="A roadmap, not a prediction. The 2026 column is the only one with anything already in motion."
        />

        <div ref={root} className="relative">
          {/* Horizontal rail across the three columns on desktop */}
          <div className="relative mb-10 hidden h-px lg:block">
            <span aria-hidden className="absolute inset-0 bg-[var(--rule)]" />
            <span
              ref={rail}
              aria-hidden
              className="absolute inset-0 origin-left bg-gradient-to-r from-[var(--primary)] via-[var(--electric)] to-[var(--cyan)]"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {roadmap.map((phase, i) => (
              <motion.div
                key={phase.year}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-70px" }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(i * 0.1, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative"
              >
                {/* Node sitting on the rail */}
                <span
                  className="roadmap-dot absolute -top-[46px] left-0 hidden h-3 w-3 rounded-full lg:block"
                  style={{
                    background: phase.accent,
                    boxShadow: `0 0 18px 2px ${phase.accent}80`,
                  }}
                  aria-hidden
                />

                <div className="glass gradient-border flex h-full flex-col rounded-2xl p-7 transition-shadow duration-300 hover:shadow-[0_0_50px_-14px_var(--glow-primary)]">
                  <div className="flex items-baseline justify-between gap-3">
                    {/* 2028+'s cyan accent is 1.8:1 on the light theme's card;
                        the gradient is theme-aware. The rail node keeps the
                        per-phase accent. */}
                    <span className="font-display text-4xl font-bold tabular-nums text-gradient">
                      {phase.year}
                    </span>
                    <span className="label">{phase.status}</span>
                  </div>

                  <h3 className="display mt-5 text-xl">{phase.title}</h3>

                  <hr className="rule mt-6" />

                  <ul className="mt-5 flex flex-1 flex-col gap-3">
                    {phase.milestones.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-sm text-[var(--muted)]">
                        <span
                          className="roadmap-dot mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: phase.accent }}
                          aria-hidden
                        />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--glass)] px-4 py-2 text-xs text-[var(--muted)]">
            <Sparkles size={13} className="text-[var(--cyan)]" aria-hidden />
            Revisited every quarter — the plan changes when the evidence does
          </span>
        </div>
      </div>
    </section>
  );
}
