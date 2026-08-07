"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  BookOpen,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data/experience";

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

export default function Experience() {
  return (
    <section id="experience" className="section-pad section-alt relative">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Experience"
          index="04"
          title="The journey so far"
          description="From electronics fundamentals to provisioning and running infrastructure in production."
        />

        {/* Single left rail. Each card is normal flow inside a padded <li>, so
            it can never overflow the viewport the way the old alternating
            md:w-[calc(50%-…)] + margin layout did on ~375px phones. */}
        <ol className="relative">
          <div
            className="absolute left-[18px] top-3 bottom-3 w-px bg-gradient-to-b from-[var(--primary)] via-[var(--electric)] to-transparent"
            aria-hidden
          />

          {experience.map((item, i) => {
            const current = i === 0;
            const Icon = (item.type && typeIcon[item.type]) || Briefcase;
            return (
              <li key={item.period} className="group relative pb-12 pl-16 last:pb-0">
                {/* Type-icon node on the spine — the current role glows + pings */}
                <span
                  className={`absolute left-[18px] top-1 z-10 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border bg-[var(--background)] transition-colors duration-300 ${
                    current
                      ? "border-[var(--cyan)] text-[var(--cyan)] shadow-[0_0_16px_-2px_var(--cyan)]"
                      : "border-[var(--rule)] text-[var(--muted)] group-hover:border-[var(--primary-soft)] group-hover:text-[var(--primary-soft)]"
                  }`}
                  aria-hidden
                >
                  <Icon size={16} />
                  {current && (
                    <span className="absolute inset-0 rounded-full border border-[var(--cyan)] opacity-60 motion-safe:animate-ping" />
                  )}
                </span>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="glass gradient-border overflow-hidden rounded-2xl transition-shadow duration-300 hover:shadow-[0_0_50px_-12px_var(--glow-primary)]"
                >
                  {item.image && (
                    <div className="relative h-28 w-full sm:h-32">
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        sizes="(min-width: 768px) 42rem, 90vw"
                        className="object-cover opacity-90"
                      />
                      {/* fade the photo's lower edge into the card body */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--card)] to-transparent" />
                    </div>
                  )}

                  <div className="p-6 sm:p-7">
                    {/* Eyebrow row: dates + status/type */}
                    <div className="mb-2.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="label text-[var(--cyan)]">{item.period}</span>
                      {current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--rule)] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--muted)]">
                          <span className="pulse-dot" /> Current
                        </span>
                      )}
                      {item.type && item.type !== "work" && (
                        <span className="rounded-full border border-[var(--rule)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                          {typeLabel[item.type] ?? item.type}
                        </span>
                      )}
                    </div>

                    <h3 className="display text-xl">{item.title}</h3>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                      <span className="font-medium text-[var(--primary-soft)]">
                        {item.org}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-[var(--muted)]">
                          <MapPin size={13} aria-hidden /> {item.location}
                        </span>
                      )}
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-[var(--muted)]">
                      {item.description}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {item.points.map((p) => (
                        <li
                          key={p}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--muted)]"
                        >
                          <CheckCircle2
                            size={15}
                            className="mt-0.5 shrink-0 text-[var(--primary-soft)]"
                            aria-hidden
                          />
                          {p}
                        </li>
                      ))}
                    </ul>

                    {item.tech && (
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {item.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[var(--rule)] px-2.5 py-1 text-[11px] text-[var(--muted)] transition-colors duration-200 hover:border-[var(--primary-soft)] hover:text-[var(--foreground)]"
                          >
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
      </div>
    </section>
  );
}
