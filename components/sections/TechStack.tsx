"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { techStack } from "@/lib/data/skills";

// Infinite marquee of tech chips; hovering a chip reveals a detail card.
export default function TechStack() {
  const [hovered, setHovered] = useState<string | null>(null);
  const active = techStack.find((t) => t.name === hovered);
  const doubled = [...techStack, ...techStack];

  return (
    <section id="techstack" className="section-pad relative overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Tech Stack"
          index="10"
          title="Tools I speak fluently"
          description="Hover any technology to see how I use it."
        />
      </div>

      <div className="relative">
        <div className="flex w-max animate-marquee gap-4 px-6">
          {doubled.map((t, i) => (
            <button
              key={`${t.name}-${i}`}
              onMouseEnter={() => setHovered(t.name)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(t.name)}
              onBlur={() => setHovered(null)}
              className={`glass shrink-0 rounded-2xl px-6 py-4 font-display text-sm font-semibold transition-all ${
                hovered === t.name
                  ? "border-[var(--cyan)] text-[var(--cyan)] shadow-[0_0_30px_-6px_var(--glow-cyan)]"
                  : "text-[var(--muted)]"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
        {/* edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[var(--background)] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[var(--background)] to-transparent" />
      </div>

      <div className="mx-auto mt-8 flex min-h-24 max-w-xl items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {active ? (
            <motion.div
              key={active.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="glass w-full rounded-2xl p-5 text-center"
            >
              <div className="flex items-center justify-center gap-4 text-xs text-[var(--cyan)]">
                <span>{active.years} experience</span>
                <span aria-hidden>•</span>
                <span>{active.projects}+ projects</span>
              </div>
              <p className="mt-2 text-sm text-[var(--muted)]">{active.description}</p>
            </motion.div>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="text-sm text-[var(--muted)]"
            >
              ← Hover a technology to see the details →
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
