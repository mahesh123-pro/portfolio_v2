"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import { DOMAINS, projects, type DomainId, type Project } from "@/lib/data/projects";
import { siteConfig } from "@/lib/config";
import { EASE_REVEAL, SPRING, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

/**
 * The work, grouped by the kind of build.
 *
 * The card is where the site's hover vocabulary is fully assembled: the panel
 * lifts, its ground takes a wash under the cursor, its border lights at the
 * nearest pixel, the still lifts inside its frame, the title picks up an
 * underline, and the ↗ leaves toward the corner — six movements, all fired by
 * one `.hl-group` on the panel, so the entire card is the target rather than
 * the six things inside it.
 */

function LiveBadge() {
  return (
    <span className="chip material border-[color-mix(in_srgb,var(--ok)_35%,transparent)] text-[var(--ok)]">
      <span className="dot-live" aria-hidden />
      Live
    </span>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const frame = useRef(0);

  // Written straight to the node, coalesced to one write per frame — see the
  // note in components/ui/GlassCard.tsx.
  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const { clientX, clientY } = e;
    if (frame.current) return;
    frame.current = requestAnimationFrame(() => {
      frame.current = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${clientX - rect.left}px`);
      el.style.setProperty("--my", `${clientY - rect.top}px`);
    });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.5, ease: EASE_REVEAL, delay: Math.min(index * 0.05, 0.3) }}
      className="flex flex-col"
    >
      <Link
        ref={ref}
        href={`/projects/${project.slug}`}
        onPointerMove={onPointerMove}
        className="surface hl-group hl-lift spotlight hl-edge flex flex-1 flex-col overflow-hidden"
      >
        <div className="hover-media relative aspect-[16/10] overflow-hidden border-b border-[var(--rule)]">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes="(min-width: 1280px) 26vw, (min-width: 640px) 45vw, 92vw"
            className="object-cover object-top"
          />
          <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2">
            <span className="chip material">Case study</span>
            {project.live && <LiveBadge />}
          </div>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-start justify-between gap-4">
            <h3 className="display-3 text-lg">
              <span className="link-underline">{project.title}</span>
            </h3>
            <ArrowUpRight
              className="hl-arrow-ne mt-1 shrink-0 text-[var(--muted)]"
              size={18}
              aria-hidden
            />
          </div>

          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{project.tagline}</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.slice(0, 4).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {(project.live || project.github) && (
        <div className="mt-3 flex flex-wrap items-center gap-5 px-1">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="hl-group link-underline inline-flex items-center gap-1.5 text-xs font-medium text-[var(--foreground)]"
            >
              <ExternalLink size={13} aria-hidden /> Visit live site
            </a>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hl-group link-underline inline-flex items-center gap-1.5 text-xs text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
            >
              <Github size={13} aria-hidden /> Source
            </a>
          ) : (
            project.repoStatus === "private" && (
              <span className="inline-flex items-center gap-1.5 text-xs text-[var(--muted)]">
                <Github size={13} aria-hidden /> Private repo
              </span>
            )
          )}
        </div>
      )}
    </motion.article>
  );
}

function DomainHeader({
  label,
  description,
  count,
}: {
  label: string;
  description: string;
  count: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.5, ease: EASE_REVEAL }}
      className="mb-8 flex flex-col gap-2 border-l border-[var(--rule)] pl-5"
    >
      <div className="flex flex-wrap items-baseline gap-3">
        <h3 className="display-3 text-xl sm:text-2xl">{label}</h3>
        <span className="index tabular-nums">
          {String(count).padStart(2, "0")} {count === 1 ? "project" : "projects"}
        </span>
      </div>
      <p className="measure text-sm text-[var(--muted)]">{description}</p>
    </motion.div>
  );
}

export default function Projects() {
  const [active, setActive] = useState<DomainId | "all">("all");

  // Featured work leads inside each domain group.
  const byDomain = useMemo(() => {
    const sorted = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));
    return DOMAINS.map((d) => ({
      ...d,
      items: sorted.filter((p) => p.domain === d.id),
    })).filter((d) => d.items.length > 0);
  }, []);

  const groups = active === "all" ? byDomain : byDomain.filter((d) => d.id === active);
  const liveCount = projects.filter((p) => p.live).length;

  const filters = [
    { id: "all" as const, label: "All work", count: projects.length },
    ...byDomain.map((d) => ({ id: d.id, label: d.label, count: d.items.length })),
  ];

  return (
    <section id="projects" className="section">
      <div className="shell">
        <SectionHeading
          section="projects"
          eyebrow="Featured Work"
          title="Infrastructure, products, and the pipelines between"
          description={`${projects.length} builds across ${byDomain.length} domains — ${liveCount} of them live right now. Open any card for the full case study.`}
        />

        {/* Domain filters. The selected pill is one shared layout element that
            slides between chips rather than a background fading in and out at
            two places at once. */}
        <div className="mt-14 mb-14 flex flex-wrap gap-2">
          {filters.map((chip) => {
            const isActive = active === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setActive(chip.id)}
                aria-pressed={isActive}
                className={cn(
                  "chip relative px-4 py-2 text-sm",
                  isActive
                    ? "border-transparent text-[var(--background)]"
                    : "hover:border-[var(--foreground)] hover:text-[var(--foreground)]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="project-domain-pill"
                    transition={SPRING}
                    className="absolute inset-0 -z-10 rounded-full bg-[var(--foreground)]"
                  />
                )}
                {chip.label}
                <span
                  className={cn(
                    "text-[11px] tabular-nums",
                    isActive ? "opacity-60" : "opacity-70"
                  )}
                >
                  {chip.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-20">
          <AnimatePresence mode="popLayout">
            {groups.map((group) => (
              <motion.div
                key={group.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
              >
                <DomainHeader
                  label={group.label}
                  description={group.description}
                  count={group.items.length}
                />
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {group.items.map((project, i) => (
                    <ProjectCard key={project.slug} project={project} index={i} />
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-20 border-t border-[var(--rule)] pt-8 text-sm text-[var(--muted)]">
          More experiments and source code on{" "}
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline font-medium text-[var(--foreground)]"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}
