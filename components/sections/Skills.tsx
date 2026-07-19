"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/lib/data/skills";

// Each category renders as a "skill sphere": a glowing core with skills
// orbiting on an animated ring (pure CSS transforms — no extra WebGL).
function SkillSphere({
  name,
  color,
  skills,
  delay,
}: {
  name: string;
  color: string;
  skills: string[];
  delay: number;
}) {
  const radius = 92;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className="glass relative flex h-64 flex-col items-center justify-center overflow-hidden rounded-3xl p-4"
    >
      {/* glow backdrop */}
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: `radial-gradient(circle at 50% 50%, ${color}, transparent 70%)` }}
        aria-hidden
      />
      {/* core */}
      <div
        className="relative z-10 flex h-24 w-24 items-center justify-center rounded-full text-center font-display text-sm font-semibold"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${color}44, transparent 75%)`,
          border: `1px solid ${color}66`,
          boxShadow: `0 0 34px -6px ${color}88`,
        }}
      >
        {name}
      </div>
      {/* orbit ring */}
      <div
        className="absolute left-1/2 top-1/2 h-0 w-0"
        style={{ animation: "orbit-spin 26s linear infinite" }}
        aria-hidden
      >
        {skills.map((skill, i) => {
          const angle = (i / skills.length) * 2 * Math.PI;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius * 0.72;
          return (
            <span
              key={skill}
              className="absolute"
              style={{ transform: `translate(${x}px, ${y}px) translate(-50%, -50%)` }}
            >
              {/* counter-spin keeps the label upright while the ring rotates */}
              <span
                className="block whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={{
                  animation: "orbit-spin 26s linear infinite reverse",
                  background: "var(--glass)",
                  border: `1px solid ${color}55`,
                  color,
                }}
              >
                {skill}
              </span>
            </span>
          );
        })}
      </div>
      {/* static list for screen readers */}
      <span className="sr-only">{`${name}: ${skills.join(", ")}`}</span>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-pad relative">
      <div className="aurora" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Skills"
          title="My technology universe"
          description="Orbiting constellations of the tools I work with every day."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((cat, i) => (
            <SkillSphere
              key={cat.name}
              name={cat.name}
              color={cat.color}
              skills={cat.skills}
              delay={i * 0.08}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
