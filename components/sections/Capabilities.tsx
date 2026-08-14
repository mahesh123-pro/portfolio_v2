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

// Services and Process were two sections telling one story: what I build, and
// the loop I build it in. Split apart, the reader had to hold the first half in
// mind while scrolling the second. Merged, the practice reads as part of the
// capability rather than a separate claim.

const serviceIcons = { Layers, Cloud, Brain, Palette, FileCode, Rocket } as const;
const stepIcons = { ClipboardList, Code2, Rocket, Activity } as const;

export default function Capabilities() {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Capabilities"
          index="07"
          title="What I build, and how"
          description="Four layers, from the VPC underneath to the application on top — each shipped through the same loop."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = serviceIcons[service.icon as keyof typeof serviceIcons] ?? Layers;
            return (
              <GlassCard key={service.title} delay={(i % 2) * 0.08} className="group p-7">
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="inline-flex rounded-xl border border-[var(--rule)] p-3 transition-transform duration-300 group-hover:-translate-y-0.5"
                    style={{ color: service.accent }}
                  >
                    <Icon size={21} aria-hidden />
                  </span>
                  <span className="label inline-flex items-center rounded-full border border-[var(--rule)] px-3 py-1">
                    {service.tag}
                  </span>
                </div>

                <h3 className="display mt-6 text-lg">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>

                <hr className="rule mt-6" />

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-[13px] text-[var(--muted)]"
                    >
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
        <div className="mt-16">
          <div className="mb-8 flex items-center gap-4">
            <span className="label shrink-0">The loop</span>
            <hr className="rule w-full" />
          </div>

          <div className="relative">
            <div
              className="absolute inset-x-0 top-7 hidden h-px bg-gradient-to-r from-[var(--primary)] via-[var(--electric)] to-[var(--cyan)] opacity-30 lg:block"
              aria-hidden
            />

            <ol className="grid gap-y-9 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
              {processSteps.map((step, i) => {
                const Icon = stepIcons[step.icon as keyof typeof stepIcons] ?? ClipboardList;
                return (
                  <motion.li
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{
                      duration: 0.5,
                      delay: Math.min(i * 0.08, 0.3),
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative"
                  >
                    <div className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--rule)] bg-[var(--background)] text-[var(--primary-soft)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[var(--primary-soft)]">
                      <Icon size={20} aria-hidden />
                    </div>

                    <div className="mt-4 flex items-baseline gap-2.5">
                      <span className="index text-sm" aria-hidden>
                        {step.step}
                      </span>
                      <h3 className="display text-base">{step.title}</h3>
                    </div>

                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {step.description}
                    </p>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-[var(--rule)] pt-8">
            <span className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
              <RotateCw size={13} aria-hidden />
              Then back to the top — every change runs the same loop
            </span>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton href={siteConfig.resumePath} download variant="outline">
                Download résumé
              </MagneticButton>
              <a
                href="#projects"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary-soft)] transition-colors hover:text-foreground"
              >
                See it in the work
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
