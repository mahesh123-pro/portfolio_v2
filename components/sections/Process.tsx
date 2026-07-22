"use client";

import { motion } from "framer-motion";
import { MessageSquare, ClipboardList, Code2, Rocket } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data/services";

const iconMap = { MessageSquare, ClipboardList, Code2, Rocket } as const;

export default function Process() {
  return (
    <section id="process" className="section-pad relative overflow-hidden">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="The Process"
          title="What working together looks like"
          description="No black boxes. You always know what's being built, what it costs, and when it lands."
        />

        <div className="relative">
          {/* Connecting line across the four steps on desktop */}
          <div
            className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-[var(--primary-soft)]/40 to-transparent lg:block"
            aria-hidden
          />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, i) => {
              const Icon = iconMap[step.icon as keyof typeof iconMap] ?? MessageSquare;
              return (
                <motion.li
                  key={step.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.55, delay: i * 0.12 }}
                  className="group relative"
                >
                  <div className="glass relative z-10 inline-flex h-16 w-16 items-center justify-center rounded-2xl text-[var(--primary-soft)] transition-all duration-300 group-hover:-translate-y-1 group-hover:text-[var(--cyan)] group-hover:shadow-[0_0_35px_-8px_var(--glow-cyan)]">
                    <Icon size={26} />
                  </div>
                  <p className="mt-5 font-display text-4xl font-bold text-[var(--glass-border)] transition-colors group-hover:text-[var(--primary-soft)]/50">
                    {step.step}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-semibold">{step.title}</h3>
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
