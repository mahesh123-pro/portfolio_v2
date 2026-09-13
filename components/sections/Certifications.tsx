"use client";

import Image from "next/image";
import { Award, GraduationCap, Sparkles } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { certifications, education } from "@/lib/data/experience";

/**
 * NOTE: nothing renders this. app/page.tsx dropped it when the credential
 * strip moved into Experience.tsx, and no other route imports it. It is kept
 * on the current design system so it is not a landmine if it is ever brought
 * back — but the Education block below is the only content on the site that
 * exists nowhere else, so deleting the file would take the coursework and the
 * leadership highlights with it.
 */
export default function Certifications() {
  return (
    <section id="certifications" className="section section-alt">
      <div className="shell">
        <SectionHeading
          eyebrow="Certifications"
          index="06"
          title="AWS certified, and verifiable"
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <GlassCard key={cert.title} delay={i * 0.06} className="overflow-hidden">
              {cert.image ? (
                // 16:9 matches the badge artwork, so nothing gets cropped away.
                <div className="hover-media relative aspect-[16/9] w-full">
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
                  <h3 className="text-sm font-semibold">{cert.title}</h3>
                  {cert.status === "in-progress" && (
                    <span className="chip shrink-0">In progress</span>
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
                    className="link-underline mt-2.5 inline-flex items-center gap-1 text-xs font-medium"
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
          <GlassCard className="mx-auto mt-14 max-w-4xl overflow-hidden" hover={false}>
            <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
              {/* Identity panel — the credential itself */}
              <div className="relative border-b border-[var(--rule)] p-8 lg:border-b-0 lg:border-r">
                <div className="mb-6 inline-flex rounded-xl border border-[var(--rule)] p-3 text-[var(--muted)]">
                  <GraduationCap size={22} aria-hidden />
                </div>
                <span className="index">{education.period}</span>
                <h3 className="display-3 mt-2 text-xl">{education.degree}</h3>
                <p className="mt-2 text-sm font-medium">{education.college}</p>
              </div>

              {/* Detail panel — coursework as chips, then leadership */}
              <div className="p-8">
                <p className="label">Relevant Coursework</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {education.coursework.map((c) => (
                    <span key={c} className="chip px-3 py-1 text-xs">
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
                      <Sparkles size={15} className="mt-1 shrink-0" aria-hidden />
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
