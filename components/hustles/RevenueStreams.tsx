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
//
// The stage colours are gone. Three hand-picked hexes (#34d399/#f59e0b/#94a3b8)
// were the page's own private palette, and none of them survives a contrast
// check on the light theme's near-white card. The stage is a word, the same
// word it always was; only the colour it was redundantly repeated in is gone.
const STAGE: Record<StreamStage, string> = {
  Active: "Delivering work",
  Building: "Gaining traction",
  Exploring: "Not started yet",
};

export default function RevenueStreams() {
  return (
    <section id="revenue-streams" className="section section-alt">
      <div className="shell">
        <SectionHeading
          eyebrow="Income Architecture"
          index="02"
          title="Eight ways the work turns into income"
          description="Some of these are delivering today, some are still being built, and one hasn't started. They're labelled honestly."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {revenueStreams.map((stream, i) => {
            const Icon = iconMap[stream.icon as keyof typeof iconMap] ?? Boxes;
            const idle = stream.stage === "Exploring";

            return (
              <GlassCard
                key={stream.name}
                delay={Math.min(i * 0.06, 0.3)}
                className="flex h-full flex-col p-6"
              >
                <span
                  className="hl-tile inline-flex w-max rounded-xl border border-[var(--rule)] p-2.5"
                  style={{ color: stream.accent }}
                >
                  <Icon size={19} aria-hidden />
                </span>

                <h3 className="display-3 mt-5 text-base">{stream.name}</h3>

                <p className="mt-2 flex-1 text-[13px] leading-relaxed text-[var(--muted)]">
                  {stream.explanation}
                </p>

                <hr className="rule mt-5" />

                <div className="mt-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="display-2 text-2xl tabular-nums">
                      <Counter value={stream.count} />
                    </p>
                    <p className="label mt-1">{stream.countLabel}</p>
                  </div>

                  <span className="chip shrink-0">
                    {idle ? (
                      <Minus size={10} aria-hidden />
                    ) : (
                      <ArrowUpRight size={10} aria-hidden />
                    )}
                    {stream.stage}
                  </span>
                </div>

                <p className="mt-3 text-[11px] text-[var(--muted)]">
                  {stream.model} · {STAGE[stream.stage]}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
