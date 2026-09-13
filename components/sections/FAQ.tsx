"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { faqs } from "@/lib/data/faq";
import { siteConfig } from "@/lib/config";
import { EASE_REVEAL } from "@/lib/motion";
import { cn } from "@/lib/cn";

export default function FAQ() {
  // Single-open accordion — cleaner than letting everything sprawl open.
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section">
      <div className="shell">
        <SectionHeading
          section="faq"
          eyebrow="FAQ"
          title="Questions, answered."
          description="What recruiters and hiring managers usually want to know before a first call."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          {/* Aside — sticks alongside the list on desktop */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="surface p-7">
              <span className="inline-flex items-center gap-2">
                <span className="dot-live" aria-hidden />
                <span className="label">{siteConfig.responseTime}</span>
              </span>
              <p className="display-3 mt-5 text-xl">Still have a question?</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                If your answer isn&apos;t here, send it over — I&apos;ll get back to you
                personally.
              </p>
              <a
                href="#contact"
                className="hl-group link-underline mt-6 inline-flex items-center gap-2 text-sm font-medium"
              >
                Ask me directly
                <ArrowRight size={15} className="hl-arrow" aria-hidden />
              </a>
            </div>
          </Reveal>

          {/* Accordion. The row itself is the target: the question shifts toward
              the reader and the +/× rotates, so the whole line answers the
              pointer rather than only the 32px control at its end. */}
          <Reveal
            delay={1}
            as="div"
            className="divide-y divide-[var(--rule)] border-y border-[var(--rule)]"
          >
            {faqs.map((item, i) => {
              const isOpen = open === i;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="group flex w-full items-center justify-between gap-6 py-5 text-left"
                  >
                    <span
                      className={cn(
                        "display-3 text-base transition-colors duration-[var(--t-mid)] sm:text-lg",
                        isOpen
                          ? "text-[var(--foreground)]"
                          : "text-[var(--muted)] group-hover:text-[var(--foreground)]"
                      )}
                    >
                      {item.q}
                    </span>
                    {/* Deliberately not .hl-tile: that class's hover sets its own
                        transform, which would cancel the 45° the open state is
                        holding and un-rotate the × under the pointer. */}
                    <span
                      className={cn(
                        "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-[var(--t-mid)] ease-[var(--ease-out)]",
                        isOpen
                          ? "rotate-45 border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                          : "border-[var(--rule-strong)] text-[var(--muted)] group-hover:rotate-90 group-hover:border-[var(--foreground)] group-hover:text-[var(--foreground)]"
                      )}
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
                        transition={{ duration: 0.35, ease: EASE_REVEAL }}
                        className="overflow-hidden"
                      >
                        <p className="measure pb-6 text-sm leading-relaxed text-[var(--muted)] sm:text-[15px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
