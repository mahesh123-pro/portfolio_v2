"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/lib/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="section-pad relative">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Experience"
          index="06"
          title="The journey so far"
          description="From electronics fundamentals to provisioning and running infrastructure in production."
        />

        <div className="relative">
          {/* center line */}
          <div
            className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-[var(--primary)] via-[var(--electric)] to-transparent md:left-1/2"
            aria-hidden
          />

          <ol className="space-y-14">
            {experience.map((item, i) => {
              const left = i % 2 === 0;
              return (
                <li key={item.period} className="relative">
                  {/* node dot */}
                  <span
                    className="absolute left-4 top-2 z-10 h-3 w-3 -translate-x-1/2 rounded-full bg-[var(--cyan)] shadow-[0_0_14px_var(--cyan)] md:left-1/2"
                    aria-hidden
                  />
                  <motion.div
                    initial={{ opacity: 0, x: left ? -48 : 48 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.65 }}
                    className={`ml-10 w-[calc(100%-2.5rem)] md:ml-0 md:w-[calc(50%-2.5rem)] ${
                      left ? "md:mr-auto" : "md:ml-auto"
                    }`}
                  >
                    <div className="glass gradient-border overflow-hidden rounded-2xl transition-shadow hover:shadow-[0_0_50px_-12px_var(--glow-primary)]">
                      {item.image && (
                        <div className="relative h-40 w-full">
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="(min-width: 768px) 40vw, 90vw"
                            className="object-cover opacity-80"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] to-transparent" />
                        </div>
                      )}
                      <div className="p-6">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--cyan)]">
                            {item.period}
                          </span>
                          {item.type && item.type !== "work" && (
                            <span className="rounded-full border border-[var(--rule)] px-2 py-0.5 text-[10px] uppercase tracking-wider text-[var(--muted)]">
                              {item.type === "self-study" ? "Self-study" : item.type}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-1 font-display text-lg font-semibold">{item.title}</h3>
                        <p className="text-sm text-[var(--primary-soft)]">
                          {item.org}
                          {item.location && (
                            <span className="text-[var(--muted)]"> · {item.location}</span>
                          )}
                        </p>
                        <p className="mt-3 text-sm text-[var(--muted)]">{item.description}</p>
                        <ul className="mt-4 space-y-2">
                          {item.points.map((p) => (
                            <li key={p} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-[var(--primary-soft)]" />
                              {p}
                            </li>
                          ))}
                        </ul>
                        {item.tech && (
                          <div className="mt-5 flex flex-wrap gap-1.5">
                            {item.tech.map((t) => (
                              <span
                                key={t}
                                className="rounded-full border border-[var(--rule)] px-2.5 py-1 text-[11px] text-[var(--muted)]"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
