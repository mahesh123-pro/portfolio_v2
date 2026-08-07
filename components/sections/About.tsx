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
  FileCode,
  Container,
  Terminal,
  ShieldCheck,
  Quote,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { personalInfo, philosophy, professionalSummary, whatIDo } from "@/lib/data/profile";
import { siteConfig } from "@/lib/config";

const iconMap = {
  Layers,
  Cloud,
  Palette,
  Plug,
  Brain,
  Database,
  Gauge,
  Rocket,
  FileCode,
  Container,
  Terminal,
  ShieldCheck,
} as const;

export default function About() {
  return (
    <section id="about" className="section-pad section-alt relative">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          index="08"
          title="Infrastructure, not just interfaces."
          description="The story behind the code — who I am and what drives my work."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* No frame or backing plate — just the photograph. */}
            <div className="relative overflow-hidden rounded-2xl">
              <Image
                src="/images/about-portrait.png"
                alt={`Portrait of ${siteConfig.name}`}
                width={640}
                height={720}
                className="h-auto w-full object-cover"
              />
            </div>
            {/* w-max keeps it one line where there's room; the max-width lets it
                wrap instead of being clipped by the page's overflow-x on ~320px
                phones, where the label is wider than the portrait column. */}
            <div className="absolute -bottom-5 left-1/2 w-max max-w-[calc(100%-1.5rem)] -translate-x-1/2 rounded-full border border-[var(--rule)] bg-[var(--background)] px-5 py-2.5 text-center">
              <span className="label">{siteConfig.currentRoleLabel}</span>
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
                transition={{
                  duration: 0.5,
                  delay: Math.min(i * 0.1, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="leading-relaxed text-[var(--muted)]"
              >
                {para}
              </motion.p>
            ))}

            <div className="mt-2 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {personalInfo.map((info, i) => (
                <GlassCard key={info.label} delay={Math.min(i * 0.05, 0.3)} className="p-4">
                  <p className="label">{info.label}</p>
                  <p className="mt-1.5 text-sm font-medium">{info.value}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>

        {/* What I Do */}
        <div className="mt-24">
          <SectionHeading
            eyebrow="What I Do"
            title="From provisioning to production"
            description="The capabilities I bring to every system I build and run."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whatIDo.map((item, i) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Layers;
              return (
                <GlassCard key={item.title} delay={Math.min(i * 0.04, 0.3)} className="group p-6">
                  <div className="mb-5 inline-flex rounded-xl border border-[var(--rule)] p-3 text-[var(--muted)] transition-colors duration-300 group-hover:text-[var(--primary-soft)]">
                    <Icon size={20} />
                  </div>
                  <h3 className="display text-base">{item.title}</h3>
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
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-24 max-w-3xl rounded-2xl border border-[var(--rule)] bg-[var(--glass)] p-10 text-center sm:p-12"
        >
          <Quote className="mx-auto mb-6 text-[var(--primary-soft)]" size={24} aria-hidden />
          <p className="display text-2xl sm:text-3xl">“{philosophy.quote}”</p>
          <hr className="rule mx-auto mt-8 w-16" />
          <footer className="label mt-5">— {philosophy.author}</footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
