"use client";

import Image from "next/image";
import { Award, GraduationCap, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { certifications, education } from "@/lib/data/experience";

export default function Certifications() {
  return (
    <section id="certifications" className="section-pad section-alt relative">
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
          <GlassCard className="mx-auto max-w-4xl overflow-hidden" hover={false}>
            <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              {/* Identity panel — the credential itself */}
              <div className="relative border-b border-[var(--rule)] p-8 lg:border-b-0 lg:border-r">
                <div className="mb-6 inline-flex rounded-xl border border-[var(--rule)] p-3 text-[var(--primary-soft)]">
                  <GraduationCap size={22} aria-hidden />
                </div>
                <span className="label text-[var(--cyan)]">{education.period}</span>
                <h3 className="display mt-2 text-xl">{education.degree}</h3>
                <p className="mt-2 text-sm text-[var(--primary-soft)]">{education.college}</p>
              </div>

              {/* Detail panel — coursework as chips, then leadership */}
              <div className="p-8">
                <p className="label">Relevant Coursework</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.coursework.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-[var(--rule)] px-3 py-1 text-xs text-[var(--muted)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                <hr className="rule my-6" />

                <p className="label">Highlights &amp; Leadership</p>
                <ul className="mt-3 space-y-2.5">
                  {education.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]"
                    >
                      <Sparkles
                        size={15}
                        className="mt-0.5 shrink-0 text-[var(--cyan)]"
                        aria-hidden
                      />
                      {h}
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
