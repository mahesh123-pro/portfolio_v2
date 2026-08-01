"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { faqs } from "@/lib/data/faq";
import { siteConfig } from "@/lib/config";

export default function FAQ() {
  // Single-open accordion — cleaner than letting everything sprawl open.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="FAQ"
          index="14"
          title="Questions, answered."
          description="What recruiters and hiring managers usually want to know before a first call."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)]">
          {/* Aside — sticks alongside the list on desktop */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass gradient-border rounded-2xl p-6">
              <span className="inline-flex items-center gap-2">
                <span className="pulse-dot" aria-hidden />
                <span className="label">{siteConfig.responseTime}</span>
              </span>
              <p className="mt-4 font-display text-xl">Still have a question?</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                If your answer isn&apos;t here, send it over — I&apos;ll get back to you personally.
              </p>
              <a
                href="#contact"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--cyan)]"
              >
                Ask me directly
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* Accordion */}
          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]"
          >
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <li key={item.q}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={`font-display text-base transition-colors duration-200 sm:text-lg ${
                        isOpen
                          ? "text-foreground"
                          : "text-[var(--muted)] group-hover:text-foreground"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                        isOpen
                          ? "rotate-45 border-[var(--primary-soft)] text-[var(--primary-soft)]"
                          : "border-[var(--rule)] text-[var(--muted)] group-hover:border-[var(--primary-soft)]"
                      }`}
                      aria-hidden
                    >
                      <Plus size={16} />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${i}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}
