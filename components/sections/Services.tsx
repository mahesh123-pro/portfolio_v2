"use client";

import { Layers, Cloud, Brain, Palette, Check, Clock, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { services } from "@/lib/data/services";

const iconMap = { Layers, Cloud, Brain, Palette } as const;

export default function Services() {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div className="grid-texture" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="How I can help your business"
          description="Clear scope, fixed quotes, and a working preview from week one — pick the engagement that matches where you are."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Layers;
            return (
              <GlassCard key={service.title} delay={(i % 2) * 0.1} className="group p-7">
                <div className="flex items-start justify-between gap-4">
                  <span
                    className="inline-flex rounded-2xl p-3.5 transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background: `linear-gradient(135deg, ${service.accent}33, ${service.accent}12)`,
                      color: service.accent,
                    }}
                  >
                    <Icon size={24} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--glass-border)] px-3 py-1 text-[11px] text-[var(--muted)]">
                    <Clock size={12} /> {service.timeline}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-semibold">{service.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {service.description}
                </p>

                <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-2 text-[13px] text-[var(--muted)]">
                      <Check size={14} className="mt-0.5 shrink-0 text-[var(--cyan)]" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary-soft)] transition-colors hover:text-[var(--cyan)]"
                >
                  Discuss this project
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>
              </GlassCard>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <p className="text-sm text-[var(--muted)]">
            Not sure which one you need? Start with a free 30-minute call.
          </p>
          <MagneticButton href="#contact">
            Book a discovery call <ArrowRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
