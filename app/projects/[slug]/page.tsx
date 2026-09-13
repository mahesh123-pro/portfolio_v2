import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Lightbulb,
  Rocket,
  Clock,
  MousePointerClick,
  Target,
} from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import { getProject, projects } from "@/lib/data/projects";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: {
      title: project.title,
      description: project.tagline,
      images: [{ url: project.image }],
    },
  };
}

/**
 * One block of the case study. A hairline and a tracked label rather than a
 * bordered card with a cyan heading — a page made entirely of cards has no
 * hierarchy, because everything on it is equally emphasised.
 */
function Block({
  title,
  children,
  icon: Icon,
}: {
  title: string;
  children: React.ReactNode;
  icon?: React.ComponentType<{ size?: number; className?: string }>;
}) {
  return (
    <section className="border-t border-[var(--rule)] pt-6">
      <h2 className="label flex items-center gap-2">
        {Icon && <Icon size={13} aria-hidden />} {title}
      </h2>
      <div className="mt-4 text-sm leading-relaxed text-[var(--muted)]">{children}</div>
    </section>
  );
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <Navbar />
      <main className="shell pt-32 pb-24">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/#projects"
            className="hl-group link-underline inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
          >
            {/* Points back the way it came, so it leaves leftward. */}
            <ArrowLeft size={15} className="hl-arrow-back" aria-hidden /> All projects
          </Link>

          {/* Header */}
          <header className="mt-10">
            <h1 className="display-1">{project.title}</h1>
            <p className="lead measure mt-6">{project.tagline}</p>

            <div className="mt-8 flex flex-wrap items-center gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid hl-group"
                >
                  Visit live site <ArrowUpRight size={15} className="hl-arrow-ne" aria-hidden />
                </a>
              )}
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <Github size={15} aria-hidden /> Source
                </a>
              )}
            </div>
          </header>

          {/* Hero image */}
          <div className="hover-media mt-14 overflow-hidden rounded-[var(--r-lg)] border border-[var(--rule)]">
            <Image
              src={project.image}
              alt={`${project.title} main screenshot`}
              width={1200}
              height={700}
              priority
              sizes="(min-width: 1024px) 56rem, 100vw"
              className="h-auto w-full object-cover"
            />
          </div>

          {/* Case study */}
          <div className="mt-20 grid gap-12">
            <div className="grid gap-12 md:grid-cols-2">
              <Block title="The problem">{project.problem}</Block>
              <Block title="The solution">{project.solution}</Block>
            </div>

            <Block title="Key features" icon={CheckCircle2}>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 size={14} className="mt-1 shrink-0" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </Block>

            {(project.howToUse || project.useCases) && (
              <div className="grid gap-12 md:grid-cols-2">
                {project.howToUse && (
                  <Block title="How to use" icon={MousePointerClick}>
                    <ol className="space-y-2.5">
                      {project.howToUse.map((step, i) => (
                        <li key={step} className="flex items-start gap-2.5">
                          <span className="index shrink-0 pt-0.5">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </Block>
                )}
                {project.useCases && (
                  <Block title="Where to use it" icon={Target}>
                    <ul className="space-y-2.5">
                      {project.useCases.map((u) => (
                        <li key={u} className="flex items-start gap-2">
                          <Target size={14} className="mt-1 shrink-0" aria-hidden />
                          {u}
                        </li>
                      ))}
                    </ul>
                  </Block>
                )}
              </div>
            )}

            <Block title="Architecture">{project.architecture}</Block>

            <div className="grid gap-12 md:grid-cols-2">
              <Block title="Results" icon={Rocket}>
                {project.results}
              </Block>
              <Block title="Timeline" icon={Clock}>
                {project.timeline}
              </Block>
            </div>

            <Block title="Lessons learned" icon={Lightbulb}>
              <ul className="space-y-2.5">
                {project.lessons.map((l) => (
                  <li key={l} className="flex items-start gap-2.5">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-[var(--rule-strong)]" aria-hidden />
                    {l}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Future improvements">
              <ul className="space-y-2.5">
                {project.future.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <span className="mt-2.5 h-px w-3 shrink-0 bg-[var(--rule-strong)]" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </Block>

            {project.screenshots.length > 1 && (
              <section className="border-t border-[var(--rule)] pt-6">
                <h2 className="label">Screenshots</h2>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {project.screenshots.slice(1).map((s) => (
                    <div
                      key={s}
                      className="hover-media overflow-hidden rounded-[var(--r-md)] border border-[var(--rule)]"
                    >
                      <Image
                        src={s}
                        alt={`${project.title} screenshot`}
                        width={800}
                        height={500}
                        sizes="(min-width: 640px) 27rem, 100vw"
                        className="h-auto w-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <NextProject currentSlug={project.slug} />
        </div>
      </main>
      <Footer />
    </>
  );
}

function NextProject({ currentSlug }: { currentSlug: string }) {
  const idx = projects.findIndex((p) => p.slug === currentSlug);
  const next = projects[(idx + 1) % projects.length];
  return (
    <Link
      href={`/projects/${next.slug}`}
      className="surface hl-group hl-lift mt-20 flex items-center justify-between gap-6 p-7"
    >
      <span>
        <span className="label block">Next project</span>
        <span className="display-3 mt-2 block text-lg">
          <span className="link-underline">{next.title}</span>
        </span>
      </span>
      <ArrowUpRight className="hl-arrow-ne shrink-0 text-[var(--muted)]" aria-hidden />
    </Link>
  );
}
