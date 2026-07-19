"use client";

import Image from "next/image";
import { Award } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { certifications, education } from "@/lib/data/experience";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Certifications"
          title="Credentials that back the craft"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <GlassCard key={cert.title} delay={i * 0.06} className="overflow-hidden">
              {cert.image ? (
                <div className="relative h-36 w-full">
                  <Image
                    src={cert.image}
                    alt={`${cert.title} certificate`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] to-transparent" />
                </div>
              ) : (
                <div
                  className="flex h-36 w-full items-center justify-center"
                  style={{
                    background: `radial-gradient(circle at 50% 120%, ${cert.accent}33, transparent 70%)`,
                  }}
                >
                  <Award size={40} style={{ color: cert.accent }} aria-hidden />
                </div>
              )}
              <div className="p-5">
                <h3 className="font-display text-sm font-semibold">{cert.title}</h3>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Education */}
        <div id="education" className="mt-24">
          <SectionHeading eyebrow="Education" title="Where it all started" />
          <GlassCard className="mx-auto max-w-3xl p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-display text-lg font-semibold">{education.degree}</h3>
              <span className="text-xs uppercase tracking-widest text-[var(--cyan)]">
                {education.period}
              </span>
            </div>
            <p className="mt-1 text-sm text-[var(--primary-soft)]">{education.college}</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  Relevant Coursework
                </p>
                <ul className="mt-3 space-y-1.5">
                  {education.coursework.map((c) => (
                    <li key={c} className="text-sm text-[var(--muted)]">
                      · {c}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">
                  Highlights & Leadership
                </p>
                <ul className="mt-3 space-y-1.5">
                  {education.highlights.map((h) => (
                    <li key={h} className="text-sm text-[var(--muted)]">
                      · {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
