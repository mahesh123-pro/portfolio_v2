"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, BookOpen, CheckCircle2, MapPin, ExternalLink } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { certifications, experience } from "@/lib/data/experience";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

const typeLabel: Record<string, string> = {
  "self-study": "Self-study",
  education: "Education",
  internship: "Internship",
};

// A type-specific glyph on each rail node makes the timeline scannable at a
// glance — work vs. study vs. degree — instead of four identical dots.
const typeIcon: Record<string, LucideIcon> = {
  work: Briefcase,
  education: GraduationCap,
  "self-study": BookOpen,
  internship: Briefcase,
};

/** Writes --mx/--my so the card's wash and lit border follow the pointer. */
function track(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  el.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function Experience() {
  return (
    <section id="experience" className="section section-alt">
      <div className="shell">
        <SectionHeading
          section="experience"
          eyebrow="Experience"
          title="The journey so far"
          description="From electronics fundamentals to provisioning and running infrastructure in production."
        />

        {/* Single left rail. Each card is normal flow inside a padded <li>, so
            it can never overflow the viewport the way the old alternating
            md:w-[calc(50%-…)] + margin layout did on ~375px phones. */}
        <ol className="relative mx-auto mt-14 max-w-4xl">
          <div className="absolute left-[18px] top-3 bottom-3 w-px bg-[var(--rule-strong)]" aria-hidden />

          {experience.map((item, i) => {
            const current = i === 0;
            const Icon = (item.type && typeIcon[item.type]) || Briefcase;
            return (
              <li key={item.period} className="hl-group relative pb-12 pl-16 last:pb-0">
                {/* Type-icon node on the spine. The current role is marked by
                    weight — a filled node against outlined ones — rather than
                    by a cyan glow and a ping. */}
                <span
                  className={cn(
                    "hl-tile absolute left-[18px] top-1 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border",
                    current
                      ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                      : "border-[var(--rule-strong)] bg-[var(--background)] text-[var(--muted)]"
                  )}
                  aria-hidden
                >
                  <Icon size={16} />
                </span>

                <motion.div
                  onPointerMove={track}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.55, ease: EASE_REVEAL }}
                  className="surface hl-lift spotlight hl-edge overflow-hidden"
                >
                  {item.image && (
                    <div className="hover-media relative h-28 w-full sm:h-36">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 42rem, 90vw"
                        className="object-cover"
                      />
                      {/* Fades the photo's lower edge into the card body, so the
                          still and the text read as one panel. */}
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[var(--elevated)] via-transparent to-transparent"
                        aria-hidden
                      />
                    </div>
                  )}

                  <div className="p-6 sm:p-8">
                    {/* Eyebrow row: dates + status/type */}
                    <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="index">{item.period}</span>
                      {current && (
                        <span className="chip">
                          <span className="dot-live" aria-hidden /> Current
                        </span>
                      )}
                      {item.type && item.type !== "work" && (
                        <span className="chip">{typeLabel[item.type] ?? item.type}</span>
                      )}
                    </div>

                    <h3 className="display-3 text-xl">{item.title}</h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="font-medium">{item.org}</span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                          <MapPin size={13} aria-hidden /> {item.location}
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {item.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]"
                        >
                          <CheckCircle2 size={15} className="mt-1 shrink-0" aria-hidden />
                          {p}
                        </li>
                      ))}
                    </ul>

                    {item.tech && (
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              </li>
            );
          })}
        </ol>

        {/* ---- Credentials ----
            The strip app/page.tsx says lives here. It has been described in
            that comment for a while without ever being rendered, so the
            certifications data was reaching the page only through the JSON-LD
            in app/layout.tsx — machine-readable, invisible to the reader. */}
        <div className="mx-auto mt-20 max-w-4xl">
          <Reveal className="mb-8 flex items-center gap-4">
            <span className="label shrink-0">Credentials</span>
            <hr className="rule w-full" />
            <span className="index shrink-0 tabular-nums">{certifications.length}</span>
          </Reveal>

          <ul className="grid gap-x-10 sm:grid-cols-2">
            {certifications.map((c, i) => {
              // The row only reacts to the pointer when there is something to
              // click. A credential with no verification URL that slid aside
              // under the cursor would be promising a link it does not have.
              const rowClass = cn(
                "flex items-baseline justify-between gap-4 py-4",
                c.verifyUrl && "hl-group hl-row"
              );
              const body = (
                <>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">
                      {c.title}
                      {c.verifyUrl && (
                        <ExternalLink
                          size={12}
                          className="hl-arrow-ne ml-1.5 inline-block align-baseline text-[var(--muted)]"
                          aria-hidden
                        />
                      )}
                    </span>
                    <span className="mt-0.5 block text-xs text-[var(--muted)]">{c.issuer}</span>
                  </span>
                  <span className="index shrink-0 tabular-nums">
                    {c.status === "in-progress" ? "In progress" : c.year}
                  </span>
                </>
              );

              return (
                <Reveal
                  as="li"
                  key={c.title}
                  delay={Math.min(i, 4)}
                  className="border-b border-[var(--rule)]"
                >
                  {c.verifyUrl ? (
                    <a
                      href={c.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={rowClass}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={rowClass}>{body}</div>
                  )}
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
