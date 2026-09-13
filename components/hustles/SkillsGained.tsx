"use client";

import {
  Boxes,
  Brain,
  Cloud,
  Cog,
  Container,
  Handshake,
  Layers,
  Megaphone,
  PenTool,
  Rocket,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { skillsGained } from "@/lib/data/hustles";

const iconMap = {
  Boxes,
  Brain,
  Cloud,
  Cog,
  Container,
  Handshake,
  Layers,
  Megaphone,
  PenTool,
  Rocket,
} as const;

export default function SkillsGained() {
  return (
    <section id="skills-gained" className="section section-alt">
      <div className="shell">
        <SectionHeading
          eyebrow="What It Taught Me"
          index="07"
          title="Skills the side work paid for"
          description="Each of these came out of a specific build, not a course. The build is named on every card."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillsGained.map((skill, i) => {
            const Icon = iconMap[skill.icon as keyof typeof iconMap] ?? Boxes;
            return (
              <GlassCard
                key={skill.title}
                delay={Math.min(i * 0.05, 0.3)}
                className="flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="hl-tile inline-flex rounded-xl border border-[var(--rule)] p-2.5 text-[var(--muted)]">
                    <Icon size={19} aria-hidden />
                  </span>
                  <span className="label max-w-[55%] text-right">
                    {skill.from}
                  </span>
                </div>

                <h3 className="display-3 mt-5 text-base">{skill.title}</h3>
                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--muted)]">
                  {skill.description}
                </p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
