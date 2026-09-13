"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Brain,
  Check,
  ClipboardList,
  Cloud,
  Code2,
  FileCode,
  Layers,
  Palette,
  Rocket,
  RotateCw,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { processSteps, services } from "@/lib/data/services";
import { siteConfig } from "@/lib/config";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";

// Services and Process were two sections telling one story: what I build, and
// the loop I build it in. Split apart, the reader had to hold the first half in
// mind while scrolling the second. Merged, the practice reads as part of the
// capability rather than a separate claim.

const serviceIcons = { Layers, Cloud, Brain, Palette, FileCode, Rocket } as const;
const stepIcons = { ClipboardList, Code2, Rocket, Activity } as const;

export default function Capabilities() {
  return (
    <section id="services" className="section">
      <div className="shell">
        <SectionHeading
          section="services"
          eyebrow="Capabilities"
          title="What I build, and how"
          description="Four layers, from the VPC underneath to the application on top — each shipped through the same loop."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Layers;
            return (
              <GlassCard key={service.title} delay={(i % 2) * 0.08} className="p-7">
                <div className="flex items-start justify-between gap-4">
                  {/* The per-service accent is gone from the glyph. Six hues
                      across four cards made the grid read as a colour key with
                      nothing to key; the tile now firms up with the card like
                      every other tile on the page. */}
                  <span className="hl-tile inline-flex rounded-xl border border-[var(--rule)] p-3 text-[var(--muted)]">
                    <Icon size={21} aria-hidden />
                  </span>
                  <span className="chip">{service.tag}</span>
                </div>

                <h3 className="display-3 mt-6 text-lg">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>

                <hr className="rule mt-6" />

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[13px] text-[var(--muted)]">
                      <Check size={14} className="mt-0.5 shrink-0" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            );
          })}
        </div>

        {/* The delivery loop — previously its own numbered section */}
        <div className="mt-20">
          <div className="mb-10 flex items-center gap-4">
            <span className="label shrink-0">The loop</span>
            <hr className="rule w-full" />
          </div>

          <div className="relative">
            {/* The connecting rail. A hairline in the page's own rule colour —
                it used to be a three-stop violet→blue→cyan gradient, the last
                one left on the page. */}
            <div
              className="absolute inset-x-0 top-7 hidden h-px bg-[var(--rule)] lg:block"
              aria-hidden
            />

            <ol className="grid gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
              {processSteps.map((step, i) => {
                const Icon = stepIcons[step.icon as keyof typeof stepIcons] ?? ClipboardList;
                return (
                  <motion.li
                    key={step.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(i * 0.08, 0.3),
                      ease: EASE_REVEAL,
                    }}
                    className="hl-group relative"
                  >
                    <div className="hl-tile relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--rule)] bg-[var(--background)] text-[var(--muted)]">
                      <Icon size={20} aria-hidden />
                    </div>

                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="index" aria-hidden>
                        {step.step}
                      </span>
                      <h3 className="display-3 text-base">{step.title}</h3>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {step.description}
                    </p>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-[var(--rule)] pt-8">
            <span className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
              <RotateCw size={13} aria-hidden />
              Then back to the top — every change runs the same loop
            </span>

            <div className="flex flex-wrap items-center gap-5">
              <MagneticButton href={siteConfig.resumePath} download variant="outline">
                Download résumé
              </MagneticButton>
              <a
                href="#projects"
                className="hl-group link-underline inline-flex items-center gap-1.5 text-sm font-medium"
              >
                See it in the work
                <ArrowRight size={15} className="hl-arrow" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
