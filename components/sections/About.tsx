"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  Layers,
  Cloud,
  Palette,
  Plug,
  Brain,
  Database,
  Gauge,
  Rocket,
  Quote,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { personalInfo, philosophy, professionalSummary, whatIDo } from "@/lib/data/profile";

const iconMap = { Layers, Cloud, Palette, Plug, Brain, Database, Gauge, Rocket } as const;

export default function About() {
  return (
    <section id="about" className="section-pad relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Engineer. Leader. Builder."
          description="The story behind the code — who I am and what drives my work."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="glass relative overflow-hidden rounded-3xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)]/25 via-transparent to-[var(--cyan)]/20" />
              <Image
                src="/images/about-portrait.png"
                alt="Portrait of Mahesh Kumar"
                width={640}
                height={720}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="glass absolute -bottom-5 left-1/2 w-max -translate-x-1/2 rounded-full px-5 py-2 text-sm glow-primary">
              <span className="text-gradient font-semibold">Tech Lead @ GKLT</span>
            </div>
          </motion.div>

          {/* Summary + info cards */}
          <div className="flex flex-col gap-6">
            {professionalSummary.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="leading-relaxed text-[var(--muted)]"
              >
                {para}
              </motion.p>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {personalInfo.map((info, i) => (
                <GlassCard key={info.label} delay={i * 0.06} className="p-4">
                  <p className="text-[11px] uppercase tracking-widest text-[var(--cyan)]">
                    {info.label}
                  </p>
                  <p className="mt-1 text-sm font-medium">{info.value}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>

        {/* What I Do */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="What I Do"
            title="From idea to production"
            description="The capabilities I bring to every product I touch."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whatIDo.map((item, i) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Layers;
              return (
                <GlassCard key={item.title} delay={i * 0.05} className="group p-6">
                  <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-[var(--primary)]/30 to-[var(--electric)]/20 p-3 text-[var(--primary-soft)] transition-transform duration-300 group-hover:scale-110 group-hover:text-[var(--cyan)]">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-base font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Philosophy */}
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="glass relative mx-auto mt-24 max-w-3xl rounded-3xl p-10 text-center glow-primary"
        >
          <Quote className="mx-auto mb-4 text-[var(--primary-soft)]" size={28} aria-hidden />
          <p className="font-display text-xl font-medium leading-relaxed sm:text-2xl">
            “{philosophy.quote}”
          </p>
          <footer className="mt-4 text-sm text-[var(--muted)]">— {philosophy.author}</footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
