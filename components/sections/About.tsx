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
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/animations/Reveal";
import { personalInfo, philosophy, professionalSummary, whatIDo } from "@/lib/data/profile";
import { siteConfig } from "@/lib/config";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";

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
    <section id="about" className="section section-alt">
      <div className="shell">
        <SectionHeading
          section="about"
          eyebrow="About Me"
          title="Infrastructure, not just interfaces."
          description="The story behind the code — who I am and what drives my work."
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, ease: EASE_REVEAL }}
            className="relative"
          >
            {/* No frame or backing plate — just the photograph, which lifts
                inside its own crop under the pointer. */}
            <div className="hover-media relative overflow-hidden rounded-[var(--r-lg)]">
              <Image
                src="/images/about-portrait.png"
                alt={`Portrait of ${siteConfig.name}`}
                width={640}
                height={720}
                sizes="(min-width: 1024px) 34vw, 100vw"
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

          {/* Summary + the facts */}
          <div className="flex flex-col gap-6">
            {professionalSummary.map((para, i) => (
              <Reveal key={i} delay={i} as="p" className="leading-relaxed text-[var(--muted)]">
                {para}
              </Reveal>
            ))}

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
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
        <div className="mt-28">
          <SectionHeading
            eyebrow="What I Do"
            title="From provisioning to production"
            description="The capabilities I bring to every system I build and run."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {whatIDo.map((item, i) => {
              const Icon = iconMap[item.icon as keyof typeof iconMap] ?? Layers;
              return (
                <GlassCard key={item.title} delay={Math.min(i * 0.04, 0.3)} className="p-6">
                  <div className="hl-tile mb-5 inline-flex rounded-xl border border-[var(--rule)] p-3 text-[var(--muted)]">
                    <Icon size={20} aria-hidden />
                  </div>
                  <h3 className="display-3 text-base">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                    {item.description}
                  </p>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Philosophy. A full-bleed inverted band rather than another bordered
            card in a page already full of them — the one sentence that is meant
            to be read as a statement gets a ground of its own. */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE_REVEAL }}
          className="band-invert mt-28 rounded-[var(--r-lg)] px-8 py-16 text-center sm:px-14 sm:py-20"
        >
          <p className="display-2 measure-tight mx-auto">&ldquo;{philosophy.quote}&rdquo;</p>
          <hr className="rule mx-auto mt-10 w-16" />
          <footer className="label mt-5">— {philosophy.author}</footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
