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
          index="05"
          title="AWS certified, and verifiable"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <GlassCard key={cert.title} delay={i * 0.06} className="overflow-hidden">
              {cert.image ? (
                // 16:9 matches the badge artwork, so nothing gets cropped away.
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, 90vw"
                    className="object-cover"
                  />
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
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-sm font-semibold">{cert.title}</h3>
                  {cert.status === "in-progress" && (
                    <span className="shrink-0 rounded-full border border-[var(--rule)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                      In progress
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  {cert.issuer} · {cert.year}
                  {cert.expires && ` · valid to ${cert.expires}`}
                </p>
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-[var(--cyan)] transition-colors hover:text-[var(--foreground)]"
                  >
                    Verify credential →
                  </a>
                )}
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
