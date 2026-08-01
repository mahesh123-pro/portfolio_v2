"use client";

import { motion } from "framer-motion";
import {
  MessageSquare,
  ClipboardList,
  Code2,
  Rocket,
  Activity,
  RotateCw,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data/services";

const iconMap = { MessageSquare, ClipboardList, Code2, Rocket, Activity } as const;

export default function Process() {
  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Practice"
          index="11"
          title="How I work"
          description="Plan it, provision it as code, automate the delivery, then watch it — the same loop on every system I build."
        />

        <div className="relative">
          {/* Connecting line threaded through the icon tiles on desktop */}
          <div
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-[var(--primary)] via-[var(--electric)] to-[var(--cyan)] opacity-40 lg:block"
            aria-hidden
          />

          <ol className="grid gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
            {processSteps.map((step, i) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap] ?? MessageSquare;
              return (
                <motion.li
                  key={step.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(i * 0.08, 0.3),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative"
                >
                  {/* Gradient-ring icon tile sits on the connector line */}
                  <div className="gradient-border relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--rule)] bg-[var(--background)] text-[var(--primary-soft)] transition-transform duration-300 group-hover:-translate-y-1">
                    <Icon size={24} aria-hidden />
                  </div>

                  <div className="mt-5 flex items-baseline gap-3">
                    <span className="index text-3xl sm:text-4xl" aria-hidden>
                      {step.step}
                    </span>
                    <h3 className="display text-lg">{step.title}</h3>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                    {step.description}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* The loop is the point — say so, rather than leaving it implied */}
        <div className="mt-14 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--rule)] bg-[var(--glass)] px-4 py-2 text-xs text-[var(--muted)]">
            <RotateCw size={13} className="text-[var(--cyan)]" aria-hidden />
            Then back to the top — every change runs the same loop
          </span>
        </div>
      </div>
    </section>
  );
}
