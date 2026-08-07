"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import HustleCard from "@/components/hustles/HustleCard";
import { hustles, type HustleStatus } from "@/lib/data/hustles";

const ORDER: HustleStatus[] = ["Scaling", "Live", "Building", "Idea"];

export default function HustleGrid() {
  const [active, setActive] = useState<HustleStatus | "all">("all");

  // Shipping work leads; ideas sink to the bottom.
  const sorted = useMemo(
    () => [...hustles].sort((a, b) => ORDER.indexOf(a.status) - ORDER.indexOf(b.status)),
    []
  );

  const chips = useMemo(
    () => [
      { id: "all" as const, label: "All", count: hustles.length },
      ...ORDER.filter((s) => hustles.some((h) => h.status === s)).map((s) => ({
        id: s,
        label: s,
        count: hustles.filter((h) => h.status === s).length,
      })),
    ],
    []
  );

  const visible = active === "all" ? sorted : sorted.filter((h) => h.status === active);

  return (
    <section id="hustle-grid" className="section-pad relative overflow-hidden">
      <div className="grid-texture" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Portfolio of Bets"
          index="01"
          title="Ten things I'm building on the side"
          description="Products, client work, infrastructure and tools — each one at a different stage, each one shipped or shipping."
        />

        {/* Status filters — same layoutId pill pattern as the Projects section */}
        <div className="mb-12 flex flex-wrap justify-center gap-2">
          {chips.map((chip) => {
            const isActive = active === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => setActive(chip.id)}
                aria-pressed={isActive}
                className={`relative rounded-full border border-[var(--rule)] px-4 py-2 text-sm transition-colors ${
                  isActive ? "text-white" : "text-[var(--muted)] hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="hustle-status-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--primary)]"
                  />
                )}
                {chip.label}
                <span
                  className={`ml-1.5 text-[11px] ${isActive ? "text-white/70" : "text-[var(--muted)]"}`}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((hustle, i) => (
              <HustleCard key={hustle.id} hustle={hustle} index={i} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
