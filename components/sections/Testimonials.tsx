"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/profile";

// Duplicated once so the marquee loops seamlessly at -50%.
const track = [...testimonials, ...testimonials];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients say"
          description="The part of the work that doesn't show up in a screenshot."
        />
      </div>

      {/* Edge-to-edge marquee, faded at both ends */}
      <div
        className="relative [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="flex w-max gap-6 animate-marquee [animation-duration:48s]"
        >
          {track.map((t, i) => (
            <figure
              key={`${t.name}-${i}`}
              className="glass gradient-border w-[340px] shrink-0 rounded-3xl p-7 transition-shadow duration-300 hover:shadow-[0_0_50px_-14px_var(--glow-primary)] sm:w-[400px]"
            >
              <div className="flex items-center justify-between">
                <Quote className="text-[var(--primary-soft)]" size={22} aria-hidden />
                <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} size={13} className="fill-[#fbbf24] text-[#fbbf24]" aria-hidden />
                  ))}
                </div>
              </div>

              <blockquote className="mt-5 text-sm leading-relaxed text-[var(--foreground)]/85">
                &ldquo;{t.text}&rdquo;
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3 border-t border-[var(--glass-border)] pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--electric)] text-xs font-semibold text-white">
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block text-sm font-medium">{t.name}</span>
                  <span className="block text-xs text-[var(--muted)]">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
