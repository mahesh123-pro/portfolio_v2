"use client";

import { GraduationCap, Handshake, Rocket, Target, Workflow } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import ProgressBar from "@/components/ui/ProgressBar";
import { currentFocus } from "@/lib/data/hustles";

const iconMap = { GraduationCap, Handshake, Rocket, Target, Workflow } as const;

export default function CurrentFocus() {
  return (
    <section id="current-focus" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Right Now"
          index="04"
          title="What has my attention this quarter"
          description="A snapshot rather than a highlight reel — including the goals that aren't met yet."
        />

        {/* First two cards take the wide slots; the rest fill a 3-up row */}
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-6">
          {currentFocus.map((card, i) => {
            const Icon = iconMap[card.icon as keyof typeof iconMap] ?? Target;
            const wide = i < 2;

            return (
              <GlassCard
                key={card.label}
                delay={Math.min(i * 0.07, 0.3)}
                className={`flex h-full flex-col p-6 ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className="hl-tile inline-flex rounded-xl border border-[var(--rule)] p-2.5"
                    style={{ color: card.accent }}
                  >
                    <Icon size={19} aria-hidden />
                  </span>
                  <span className="label">{card.label}</span>
                </div>

                <h3 className="display-3 mt-5 text-lg">{card.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {card.detail}
                </p>

                {/* Neutral fill, like every other meter on the site — the
                    per-card accent already identifies the card in its glyph. */}
                <ProgressBar
                  className="mt-6"
                  value={card.progress}
                  label="Progress"
                  meta={card.meta}
                />
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
