"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { learningTopics, testimonials } from "@/lib/data/profile";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Learning() {
  return (
    <section id="learning" className="section-pad relative">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Always Learning"
          title="What I'm exploring now"
          description="A developer's edge is curiosity — here's where mine is pointed."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningTopics.map((topic, i) => (
            <GlassCard key={topic.title} delay={i * 0.06} className="p-6">
              <span className="rounded-full border border-[var(--glass-border)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-[var(--cyan)]">
                {topic.tag}
              </span>
              <h3 className="mt-4 font-display text-base font-semibold">{topic.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {topic.description}
              </p>
            </GlassCard>
          ))}
        </div>

        {/* Testimonials */}
        <div id="testimonials" className="mt-24">
          <SectionHeading eyebrow="Testimonials" title="What people say" />
          <div className="grid gap-5 sm:grid-cols-2">
            {testimonials.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: (i % 2) * 0.1 }}
                className="glass rounded-2xl p-6 transition-shadow hover:shadow-[0_0_40px_-12px_var(--glow-primary)]"
              >
                <Quote size={20} className="text-[var(--primary-soft)]" aria-hidden />
                <blockquote className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                  “{t.text}”
                </blockquote>
                <figcaption className="mt-4">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-[var(--cyan)]">{t.role}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
