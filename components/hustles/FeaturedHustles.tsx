"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lightbulb,
  Target,
  Trophy,
} from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import StatusBadge from "@/components/ui/StatusBadge";
import { featuredHustles } from "@/lib/data/hustles";
import { getProject } from "@/lib/data/projects";
import { EASE_REVEAL, VIEWPORT } from "@/lib/motion";
import { cn } from "@/lib/cn";

function Block({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h4 className="label flex items-center gap-2">
        <Icon size={13} aria-hidden /> {title}
      </h4>
      <div className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">{children}</div>
    </div>
  );
}

export default function FeaturedHustles() {
  // Only hustles backed by a real case study can carry a breakdown this deep —
  // aggregate hustles like the client studio have no single slug to pull from.
  const showcases = featuredHustles.flatMap((hustle) => {
    const project = hustle.projectSlug ? getProject(hustle.projectSlug) : undefined;
    return project ? [{ hustle, project }] : [];
  });

  return (
    <section id="featured-hustles" className="section section-alt">
      <div className="shell">
        <SectionHeading
          eyebrow="Deep Dives"
          index="06"
          title="Three builds, taken apart"
          description="The problem, what I actually shipped, what it cost me in lessons — and a link to the full case study."
        />

        <div className="mt-14 flex flex-col gap-20 lg:gap-28">
          {showcases.map(({ hustle, project }, i) => {
            const flipped = i % 2 === 1;

            return (
              <motion.article
                key={hustle.id}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.6, ease: EASE_REVEAL }}
                className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12"
              >
                {/* Hero image */}
                <div className={cn("lg:col-span-5", flipped && "lg:order-2")}>
                  <div className="surface hl-group hl-lift sticky top-28 overflow-hidden">
                    <div className="hover-media relative aspect-[4/3]">
                      <Image
                        src={project.image}
                        alt={`${project.title} interface`}
                        fill
                        sizes="(min-width: 1024px) 40vw, 92vw"
                        className="object-cover object-top"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[var(--elevated)] via-transparent to-transparent"
                        aria-hidden
                      />
                      <div className="absolute left-4 top-4">
                        <StatusBadge status={hustle.status} />
                      </div>
                    </div>

                    <dl className="grid grid-cols-2 gap-4 border-t border-[var(--rule)] p-5">
                      <div>
                        <dt className="label">Revenue model</dt>
                        <dd className="mt-1 text-xs font-medium">{hustle.revenueModel}</dd>
                      </div>
                      <div>
                        <dt className="label">Launched</dt>
                        <dd className="mt-1 text-xs font-medium tabular-nums">
                          {hustle.launchYear}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {/* Case-study breakdown */}
                <div className={cn("lg:col-span-7", flipped && "lg:order-1")}>
                  <div className="flex items-baseline gap-3">
                    <span className="index text-3xl sm:text-4xl" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="display-2 text-2xl sm:text-3xl">{hustle.name}</h3>
                  </div>
                  <p className="mt-2 text-sm text-[var(--muted)]">{project.tagline}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </div>

                  <hr className="rule my-7" />

                  <div className="grid gap-6 sm:grid-cols-2">
                    <Block title="The problem" icon={Target}>
                      {project.problem}
                    </Block>
                    <Block title="The solution" icon={Lightbulb}>
                      {project.solution}
                    </Block>
                  </div>

                  <div className="mt-6">
                    <Block title="What shipped" icon={CheckCircle2}>
                      <ul className="grid gap-2 sm:grid-cols-2">
                        {project.features.slice(0, 6).map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <CheckCircle2 size={13} className="mt-1 shrink-0" aria-hidden />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </Block>
                  </div>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <Block title="Challenges & lessons" icon={Lightbulb}>
                      <ul className="space-y-1.5">
                        {project.lessons.map((l) => (
                          <li key={l}>· {l}</li>
                        ))}
                      </ul>
                    </Block>
                    <div className="space-y-6">
                      <Block title="Results" icon={Trophy}>
                        {project.results}
                      </Block>
                      <Block title="Timeline" icon={Clock}>
                        {project.timeline}
                      </Block>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="btn btn-solid hl-group px-5 py-2.5"
                    >
                      Full case study <ArrowUpRight size={15} className="hl-arrow-ne" aria-hidden />
                    </Link>

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline px-5 py-2.5"
                      >
                        <ExternalLink size={14} aria-hidden /> Live demo
                      </a>
                    )}

                    {project.github ? (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
                      >
                        <Github size={14} aria-hidden /> Repository
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-2 text-sm text-[var(--muted)]">
                        <Github size={14} aria-hidden /> Private repo
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
