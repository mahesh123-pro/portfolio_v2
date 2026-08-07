"use client";

import { Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import TiltCard from "@/components/ui/TiltCard";
import { testimonials } from "@/lib/data/profile";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

// Reuses the same `testimonials` array as the homepage section rather than
// inventing hustle-specific quotes — these are the people the work was for.
// Rendered as a static tilt grid so it doesn't read as a duplicate of the
// homepage marquee.
export default function HustleTestimonials() {
  return (
    <section id="hustle-testimonials" className="section-pad section-alt relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Testimonials"
          index="10"
          title="From the people it was built for"
          description="Clients, founders and collaborators — the part of side work that doesn't show up in a repo."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <TiltCard key={t.name} max={5}>
              <GlassCard delay={Math.min(i * 0.07, 0.3)} className="flex h-full flex-col p-7">
                <Quote className="text-[var(--primary-soft)]" size={22} aria-hidden />

                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-[var(--foreground)]/85">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--rule)] pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--rule)] bg-[var(--primary)]/12 text-xs font-semibold text-[var(--primary-soft)]">
                    {initials(t.name)}
                  </span>
                  <span>
                    <span className="display block text-sm">{t.name}</span>
                    <span className="mt-0.5 block text-xs text-[var(--muted)]">
                      {t.role}
                      {t.company && ` · ${t.company}`}
                    </span>
                  </span>
                </figcaption>
              </GlassCard>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
