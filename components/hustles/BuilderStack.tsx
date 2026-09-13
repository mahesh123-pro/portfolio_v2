"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Layers } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { techStack } from "@/lib/data/skills";
import { extraStack, type StackItem } from "@/lib/data/hustles";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

// The 15 the brief asks for, in order, then everything else. Names are matched
// against the merged stack so this list can never invent an entry that has no
// experience data behind it.
const PREFERRED = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Firebase",
  "AWS",
  "Azure",
  "Docker",
  "Git",
  "GitHub Actions",
  "Vercel",
  "Cloudflare",
  "OpenAI APIs",
];

export default function BuilderStack() {
  const stack = useMemo<StackItem[]>(() => {
    const merged = [...techStack, ...extraStack];
    const rank = (name: string) => {
      const i = PREFERRED.indexOf(name);
      return i === -1 ? PREFERRED.length : i;
    };
    return [...merged].sort((a, b) => rank(a.name) - rank(b.name));
  }, []);

  const [activeName, setActiveName] = useState(stack[0].name);
  const active = stack.find((s) => s.name === activeName) ?? stack[0];

  return (
    <section id="builder-stack" className="section">
      <div className="shell">
        <SectionHeading
          eyebrow="Tech Stack"
          index="05"
          title="What everything is built on"
          description="Hover or tab through any tool to see how long I've used it and how many builds it's in."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Tiles */}
          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:col-span-7 lg:grid-cols-4">
            {stack.map((item, i) => {
              const isActive = item.name === activeName;
              return (
                <motion.button
                  key={item.name}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(i * 0.03, 0.3),
                    ease: EASE_REVEAL,
                  }}
                  onMouseEnter={() => setActiveName(item.name)}
                  onFocus={() => setActiveName(item.name)}
                  onClick={() => setActiveName(item.name)}
                  aria-pressed={isActive}
                  className={cn(
                    "surface hl-lift rounded-xl px-3 py-4 text-center text-xs font-medium",
                    isActive
                      ? "border-[var(--foreground)] text-[var(--foreground)]"
                      : "text-[var(--muted)] hover:text-[var(--foreground)]"
                  )}
                >
                  {item.name}
                  {/* Sighted users read the panel; screen readers get it here,
                      so no aria-live chatter is needed on hover. */}
                  <span className="sr-only">
                    {" "}
                    — {item.years}, used in {item.projects} projects. {item.description}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Detail panel — one panel instead of per-tile popovers, which would
              need clipping and positioning logic for sixteen tiles. */}
          <div className="lg:col-span-5">
            <div className="surface sticky top-28 p-7">
              <span className="inline-flex rounded-xl border border-[var(--rule)] p-2.5 text-[var(--muted)]">
                <Layers size={19} aria-hidden />
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_REVEAL }}
                  aria-hidden
                >
                  <h3 className="display-3 mt-5 text-2xl">{active.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                    {active.description}
                  </p>

                  <hr className="rule mt-6" />

                  <dl className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                      <dt className="label">Experience</dt>
                      <dd className="display-3 mt-1.5 text-lg">{active.years}</dd>
                    </div>
                    <div>
                      <dt className="label">Used in</dt>
                      <dd className="display-3 mt-1.5 text-lg tabular-nums">
                        {active.projects} projects
                      </dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
