"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { learningTopics } from "@/lib/data/profile";

export default function Learning() {
  return (
    <section id="learning" className="section-pad relative">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Always Learning"
          index="12"
          title="What I'm exploring now"
          description="A developer's edge is curiosity — here's where mine is pointed."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningTopics.map((topic, i) => (
            <GlassCard key={topic.title} delay={Math.min(i * 0.06, 0.3)} className="p-6">
              <span className="label inline-block rounded-full border border-[var(--rule)] px-2.5 py-1">
                {topic.tag}
              </span>
              <h3 className="display mt-4 text-base">{topic.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {topic.description}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
