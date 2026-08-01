"use client";

import { motion } from "framer-motion";
import { MessageSquare, ClipboardList, Code2, Rocket, Activity } from "lucide-react";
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
          {/* Connecting line across the four steps on desktop */}
          <div
            className="absolute left-0 right-0 top-8 hidden h-px bg-[var(--rule)] lg:block"
            aria-hidden
          />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
                  <div className="relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-xl border border-[var(--rule)] bg-[var(--background)] text-[var(--primary-soft)] transition-transform duration-300 group-hover:-translate-y-1">
                    <Icon size={24} />
                  </div>
                  <p className="index mt-5 text-4xl">{step.step}</p>
                  <h3 className="display mt-2 text-lg">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {step.description}
                  </p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
