"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { roadmap } from "@/lib/data/hustles";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";

// A node on the rail, lit as the scrub reaches its column.
//
// Its own component so the `useTransform` can be a top-level hook — the GSAP
// version selected `.roadmap-dot` globally and staggered it, which cannot be
// expressed as a hook inside a `.map`.
function RailNode({
  progress,
  index,
  color,
}: {
  progress: MotionValue<number>;
  index: number;
  color: string;
}) {
  const start = index * 0.18;
  const opacity = useTransform(progress, [start, start + 0.22], [0.2, 1]);
  const scale = useTransform(progress, [start, start + 0.22], [0.7, 1]);

  return (
    <motion.span
      style={{ opacity, scale, background: color }}
      className="absolute -top-[46px] left-0 hidden h-3 w-3 rounded-full lg:block"
      aria-hidden
    />
  );
}

export default function FutureVision() {
  const root = useRef<HTMLDivElement>(null);

  // Matches the old trigger window: top at 75% down the viewport to bottom at 85%.
  const { scrollYProgress } = useScroll({
    target: root,
    offset: ["start 0.75", "end 0.85"],
  });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="future-vision" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Future Vision"
          index="09"
          title="Where this is going"
          description="A roadmap, not a prediction. The 2026 column is the only one with anything already in motion."
        />

        <div ref={root} className="relative mt-14">
          {/* Horizontal rail across the three columns on desktop */}
          <div className="relative mb-10 hidden h-px lg:block">
            <span aria-hidden className="absolute inset-0 bg-[var(--rule)]" />
            <motion.span
              aria-hidden
              style={{ scaleX }}
              className="absolute inset-0 origin-left bg-[var(--foreground)]"
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {roadmap.map((phase, i) => (
              <motion.div
                key={phase.year}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.55,
                  delay: Math.min(i * 0.1, 0.3),
                  ease: EASE_REVEAL,
                }}
                className="hl-group relative"
              >
                {/* Node sitting on the rail */}
                <RailNode progress={scrollYProgress} index={i} color={phase.accent} />

                <div className="surface hl-lift flex h-full flex-col p-7">
                  <div className="flex items-baseline justify-between gap-3">
                    {/* Plain foreground. 2028+'s cyan accent measured 1.8:1 on
                        the light theme's card; the rail node keeps the
                        per-phase accent, at 12px, where contrast is not
                        carrying the text. */}
                    <span className="display-2 text-4xl tabular-nums">{phase.year}</span>
                    <span className="chip">{phase.status}</span>
                  </div>

                  <h3 className="display-3 mt-5 text-xl">{phase.title}</h3>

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
          <span className="chip px-4 py-2 text-xs">
            <Sparkles size={13} aria-hidden />
            Revisited every quarter — the plan changes when the evidence does
          </span>
        </div>
      </div>
    </section>
  );
}
