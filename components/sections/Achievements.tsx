"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Counter from "@/components/ui/Counter";
import { achievements } from "@/lib/data/profile";

export default function Achievements() {
  return (
    <section id="achievements" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Achievements"
          index="07"
          title="The work, counted"
          description="Every figure here is counted from the projects and certifications on this page — nothing is rounded up."
        />
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <GlassCard key={a.label} delay={i * 0.06} className="p-6 text-center">
              <p className="font-display text-3xl font-bold text-gradient">
                <Counter value={a.value} suffix={a.suffix} />
              </p>
              <p className="mt-2 text-xs text-[var(--muted)]">{a.label}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
