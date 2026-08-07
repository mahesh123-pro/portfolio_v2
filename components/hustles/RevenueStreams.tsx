"use client";

import {
  ArrowUpRight,
  Boxes,
  Brain,
  Briefcase,
  Compass,
  Globe,
  Link2,
  Minus,
  Package,
  Server,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Counter from "@/components/ui/Counter";
import { revenueStreams, type StreamStage } from "@/lib/data/hustles";

const iconMap = { Boxes, Brain, Briefcase, Compass, Globe, Link2, Package, Server } as const;

// "Growth" is a direction, not a percentage — there is no revenue figure behind
// it to compute a percentage from, and inventing one would be a lie.
const STAGE: Record<StreamStage, { color: string; note: string }> = {
  Active: { color: "#34d399", note: "Delivering work" },
  Building: { color: "#f59e0b", note: "Gaining traction" },
  Exploring: { color: "#94a3b8", note: "Not started yet" },
};

export default function RevenueStreams() {
  return (
    <section id="revenue-streams" className="section-pad section-alt relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Income Architecture"
          index="02"
          title="Eight ways the work turns into income"
          description="Some of these are delivering today, some are still being built, and one hasn't started. They're labelled honestly."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {revenueStreams.map((stream, i) => {
            const Icon = iconMap[stream.icon as keyof typeof iconMap] ?? Boxes;
            const stage = STAGE[stream.stage];
            const idle = stream.stage === "Exploring";

            return (
              <GlassCard key={stream.name} delay={Math.min(i * 0.06, 0.3)} className="flex h-full flex-col p-6">
                <span
                  className="inline-flex w-max rounded-xl border border-[var(--rule)] p-2.5"
                  style={{ color: stream.accent }}
                >
                  <Icon size={19} aria-hidden />
                </span>

                <h3 className="display mt-5 text-base">{stream.name}</h3>

                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[var(--muted)]">
                  {stream.explanation}
                </p>

                <hr className="rule mt-5" />

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    {/* text-gradient, not the raw accent — it is theme-aware,
                        and matches how Achievements.tsx renders its counters. */}
                    <p className="font-display text-2xl font-bold tabular-nums text-gradient">
                      <Counter value={stream.count} />
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--muted)]">{stream.countLabel}</p>
                  </div>

                  <span
                    className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.14em]"
                    style={{
                      color: stage.color,
                      background: `${stage.color}14`,
                    }}
                  >
                    {idle ? (
                      <Minus size={10} aria-hidden />
                    ) : (
                      <ArrowUpRight size={10} aria-hidden />
                    )}
                    {stream.stage}
                  </span>
                </div>

                <p className="mt-3 text-[11px] text-[var(--muted)]/80">
                  {stream.model} · {stage.note}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
