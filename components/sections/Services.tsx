"use client";

import { Layers, Cloud, Brain, Palette, FileCode, Rocket, Check, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import MagneticButton from "@/components/ui/MagneticButton";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/config";

const iconMap = { Layers, Cloud, Brain, Palette, FileCode, Rocket } as const;

export default function Services() {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div className="grid-texture" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Capabilities"
          index="10"
          title="What I can build"
          description="The four layers I work across — from the VPC underneath to the application running on top."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] ?? Layers;
            return (
              <GlassCard key={service.title} delay={(i % 2) * 0.1} className="group p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex rounded-xl border border-[var(--rule)] p-3 text-[var(--primary-soft)]">
                    <Icon size={22} />
                  </span>
                  <span className="label inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] px-3 py-1">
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
                    <li key={d} className="flex items-start gap-2 text-[13px] text-[var(--muted)]">
                      <Check size={14} className="mt-0.5 shrink-0 text-[var(--muted)]" aria-hidden />
                      {d}
                    </li>
                  ))}
                </ul>

                <a
                  href="#projects"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--primary-soft)] transition-colors hover:text-[var(--foreground)]"
                >
                  See it in the work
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
            The full detail — stack, certifications and project write-ups — is in the resume.
          </p>
          <MagneticButton href={siteConfig.resumePath} download>
            Download Resume <ArrowRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
