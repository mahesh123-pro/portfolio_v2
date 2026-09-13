"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bot,
  Cloud,
  Code2,
  FileCode,
  FileText,
  GitBranch,
  MousePointer,
  Package,
  Palette,
  PenTool,
  Send,
  Server,
  Shuffle,
  Sparkles,
  Terminal,
  Triangle,
  Workflow,
} from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories, techStack } from "@/lib/data/skills";
import { toolGroups } from "@/lib/data/toolbox";
import { EASE_REVEAL, SPRING, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

// Replaces three separate sections — Skills (orbit rings), Tech Stack (marquee)
// and Toolbox (a card per tool) — which all answered the same question: what
// does he actually know, and how well?
//
// One section, two tiers: proficiency by category, then the daily toolbox as a
// dense strip. Hovering a category switches the panel beside it, so the whole
// list is browsable without a single click.

const toolIcons: Record<string, React.ComponentType<{ size?: number }>> = {
  aws: Cloud,
  terraform: FileCode,
  linux: Server,
  actions: Workflow,
  nginx: Shuffle,
  vscode: Code2,
  cursor: MousePointer,
  terminal: Terminal,
  git: GitBranch,
  figma: PenTool,
  canva: Palette,
  docker: Package,
  vercel: Triangle,
  postman: Send,
  claude: Sparkles,
  chatgpt: Bot,
  notion: FileText,
  github: Github,
};

export default function SkillsStack() {
  // techStack carries years/projects for a subset of the skills. Index it so a
  // skill chip can show its depth inline instead of needing a separate section.
  const depth = useMemo(() => new Map(techStack.map((t) => [t.name, t])), []);

  const [active, setActive] = useState(skillCategories[0].name);
  const category = skillCategories.find((c) => c.name === active) ?? skillCategories[0];
  const detail = depth.get(active) ?? null;

  const toolCount = toolGroups.reduce((n, g) => n + g.tools.length, 0);

  return (
    <section id="skills" className="section section-alt">
      <div className="shell">
        <SectionHeading
          section="skills"
          eyebrow="Skills & Stack"
          title="What I build with"
          description={`Six disciplines, ${techStack.length} technologies, and the ${toolCount} tools I open every day.`}
        />

        {/* Tier 1 — proficiency by category */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
              {skillCategories.map((c) => {
                const isActive = c.name === active;
                return (
                  <li key={c.name}>
                    <button
                      type="button"
                      onClick={() => setActive(c.name)}
                      onMouseEnter={() => setActive(c.name)}
                      onFocus={() => setActive(c.name)}
                      aria-pressed={isActive}
                      className={cn(
                        "hl-group relative flex w-full items-center justify-between gap-3 rounded-[var(--r-sm)] px-4 py-3 text-left text-sm transition-colors",
                        isActive ? "text-[var(--foreground)]" : "text-[var(--muted)]"
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skill-category-pill"
                          transition={SPRING}
                          className="absolute inset-0 -z-10 rounded-[var(--r-sm)] border border-[var(--rule)] bg-[var(--elevated)]"
                        />
                      )}
                      <span className="flex items-center gap-2.5 font-medium">
                        {/* A rule that grows into the label rather than a
                            coloured bullet — the category hues were six more
                            colours than the page spends anywhere else. */}
                        <span
                          className={cn(
                            "h-px shrink-0 bg-current transition-all duration-[var(--t-mid)] ease-[var(--ease-out)]",
                            isActive ? "w-5" : "w-2.5 opacity-50"
                          )}
                          aria-hidden
                        />
                        {c.name}
                      </span>
                      <span className="index tabular-nums">
                        {String(c.skills.length).padStart(2, "0")}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Skill chips for the active category, annotated with real depth */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE_REVEAL }}
              >
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const d = depth.get(skill);
                    return (
                      <span key={skill} className="chip px-3.5 py-2 text-sm">
                        <span className="font-medium text-[var(--foreground)]">{skill}</span>
                        {d && <span className="tabular-nums">{d.years}</span>}
                      </span>
                    );
                  })}
                </div>

                {detail && (
                  <p className="measure mt-6 text-sm leading-relaxed text-[var(--muted)]">
                    {detail.description}
                  </p>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Depth table — the years/projects that used to live in the marquee */}
            <div className="mt-12">
              <div className="mb-5 flex items-center gap-4">
                <span className="label shrink-0">Depth</span>
                <hr className="rule w-full" />
              </div>

              <ul className="grid gap-x-10 sm:grid-cols-2">
                {techStack.slice(0, 10).map((t, i) => (
                  <motion.li
                    key={t.name}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={VIEWPORT}
                    transition={{
                      duration: 0.4,
                      delay: Math.min(i * 0.03, 0.24),
                      ease: EASE_REVEAL,
                    }}
                    className="border-b border-[var(--rule)]"
                  >
                    {/* Divider on the <li>, row inside it — the row translates
                        on hover and would otherwise take the rule with it. */}
                    <div className="hl-row flex items-baseline justify-between gap-4 py-3 text-sm text-[var(--muted)]">
                      <span className="font-medium text-[var(--foreground)]">{t.name}</span>
                      <span className="flex shrink-0 items-baseline gap-3 text-[11px] tabular-nums">
                        <span>{t.years}</span>
                        <span aria-hidden>·</span>
                        <span>{t.projects} projects</span>
                      </span>
                    </div>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Tier 2 — the daily toolbox, as a dense strip rather than 18 cards */}
        <div className="mt-20">
          <div className="mb-8 flex items-center gap-4">
            <span className="label shrink-0">Daily toolbox</span>
            <hr className="rule w-full" />
            <span className="index shrink-0 tabular-nums">{toolCount}</span>
          </div>

          <div className="grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {toolGroups.map((group, gi) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{
                  duration: 0.45,
                  delay: Math.min(gi * 0.05, 0.25),
                  ease: EASE_REVEAL,
                }}
              >
                <p className="label mb-4">{group.category}</p>
                <ul className="flex flex-col gap-1">
                  {group.tools.map((tool) => {
                    const Icon = toolIcons[tool.icon] ?? Code2;
                    return (
                      <li key={tool.name} className="hl-group hl-row flex items-center gap-3 py-1.5">
                        {/* The tool's brand colour survives here and nowhere
                            else in the section: eighteen logos are genuinely
                            easier to find by hue, and the swatch is 8px. */}
                        <span
                          className="hl-tile grid h-8 w-8 shrink-0 place-items-center rounded-[var(--r-sm)] border"
                          style={{
                            borderColor: `${tool.color}38`,
                            background: `${tool.color}12`,
                            color: tool.color,
                          }}
                          aria-hidden
                        >
                          <Icon size={15} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm leading-tight font-medium text-[var(--foreground)]">
                            {tool.name}
                          </span>
                          <span className="block truncate text-[11px] text-[var(--muted)]">
                            {tool.role}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
