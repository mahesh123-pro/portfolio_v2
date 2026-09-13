"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import HustleCard from "@/components/hustles/HustleCard";
import { hustles, type HustleStatus } from "@/lib/data/hustles";
import { SPRING } from "@/lib/motion";
import { cn } from "@/lib/cn";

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
    <section id="hustle-grid" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="The Portfolio of Bets"
          index="01"
          title="Ten things I'm building on the side"
          description="Products, client work, infrastructure and tools — each one at a different stage, each one shipped or shipping."
        />

        {/* Status filters — same layoutId pill pattern as the Projects section */}
        <div className="mt-14 mb-14 flex flex-wrap gap-2">
          {chips.map((chip) => {
            const isActive = active === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActive(chip.id)}
                aria-pressed={isActive}
                className={cn(
                  "chip relative px-4 py-2 text-sm",
                  isActive
                    ? "border-transparent text-[var(--background)]"
                    : "hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="hustle-status-pill"
                    transition={SPRING}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--foreground)]"
                  />
                )}
                {chip.label}
                <span className={cn("text-[11px] tabular-nums", isActive ? "opacity-60" : "opacity-70")}>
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
