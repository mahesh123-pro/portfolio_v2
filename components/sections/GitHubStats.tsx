"use client";

/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";
import { Star, Users, FolderGit2, ExternalLink, GitBranch } from "lucide-react";
import { Github } from "@/components/ui/BrandIcons";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Counter from "@/components/ui/Counter";
import { fetchGitHubStats, type GitHubStats as Stats } from "@/lib/github";
import { achievements } from "@/lib/data/profile";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/cn";

// GitHub's own language hues — the dot is the fastest way to tell repos apart
// at a glance, and borrowed colours read as "familiar" rather than invented.
const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572A5",
  Dart: "#00B4AB",
  Java: "#b07219",
  Go: "#00ADD8",
  Shell: "#89e051",
  "C++": "#f34b7d",
};

const langColor = (lang: string | null) => (lang && LANG_COLOR[lang]) || "var(--muted)";

// ghchart bakes the colour into the image URL, so it cannot follow a runtime
// theme switch. The site's light-theme accent is the one hue that stays legible
// on both grounds — the previous 7C3AED was the last trace of the violet the
// redesign removed.
const CHART_HEX = "2563EB";

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn("animate-pulse rounded bg-[var(--surface)] motion-reduce:animate-none", className)}
      aria-hidden
    />
  );
}

// Compact relative time. Only ever runs after the client fetch resolves, so it
// can safely read the clock without risking an SSR hydration mismatch.
function timeAgo(iso: string | null): string | null {
  if (!iso) return null;
  const diff = Date.now() - Date.parse(iso);
  if (Number.isNaN(diff)) return null;
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `${Math.max(mins, 1)}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.round(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.round(months / 12)}y ago`;
}

export default function GitHubStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [chartFailed, setChartFailed] = useState(false);

  useEffect(() => {
    fetchGitHubStats().then(setStats);
  }, []);

  const metrics = [
    { label: "Public repos", value: stats?.publicRepos ?? 0, icon: FolderGit2 },
    { label: "Stars", value: stats?.totalStars ?? 0, icon: Star },
    { label: "Followers", value: stats?.followers ?? 0, icon: Users },
  ];

  return (
    <section id="github" className="section">
      <div className="shell">
        <SectionHeading
          section="github"
          eyebrow="Output"
          title="The work, counted"
          description={`Every figure is counted from the projects on this page, plus what's live on github.com/${siteConfig.githubUsername}.`}
        />

        {/* Counted from the repo's own data — this row used to be a standalone
            "Achievements" section, which separated the tallies from the live
            activity that backs them up. See lib/data/profile.ts. */}
        <ul className="mt-14 mb-10 grid grid-cols-2 gap-x-10 gap-y-8 border-y border-[var(--rule)] py-10 sm:grid-cols-4">
          {achievements.map((a) => (
            <li key={a.label}>
              <p className="display-2 text-3xl tabular-nums sm:text-5xl">
                <Counter value={a.value} suffix={a.suffix} />
              </p>
              <p className="label mt-2">{a.label}</p>
            </li>
          ))}
        </ul>

        {/* Connection status — replaces a parenthetical buried in the heading */}
        <div className="mb-5 flex items-center gap-2.5">
          {stats === null ? (
            <Skeleton className="h-4 w-40" />
          ) : stats.live ? (
            <>
              <span className="dot-live" aria-hidden />
              <span className="label">Live from the GitHub API</span>
            </>
          ) : (
            <>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--muted)]" aria-hidden />
              <span className="label">Cached snapshot — API rate limited</span>
            </>
          )}
        </div>

        {/* Metrics: one editorial spec row rather than three trophy cards. */}
        <GlassCard className="grid grid-cols-3 overflow-hidden" hover={false}>
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={cn(
                "flex flex-col items-center gap-1.5 px-3 py-8 text-center sm:flex-row sm:items-baseline sm:justify-center sm:gap-3",
                i > 0 && "border-l border-[var(--rule)]"
              )}
            >
              <m.icon className="shrink-0 text-[var(--muted)] sm:self-center" size={16} aria-hidden />
              {stats === null ? (
                <Skeleton className="h-8 w-12" />
              ) : (
                <p className="display-2 text-3xl tabular-nums sm:text-4xl">
                  <Counter value={m.value} />
                </p>
              )}
              <p className="label sm:self-center">{m.label}</p>
            </div>
          ))}
        </GlassCard>

        <div className="mt-5 grid gap-5 lg:grid-cols-[2fr_1fr]">
          {/* Recent activity — ordered by last push, matching the section title */}
          <GlassCard className="p-7" hover={false}>
            <div className="mb-6 flex items-center justify-between gap-3">
              <p className="label">Recent activity</p>
              <GitBranch size={14} className="text-[var(--muted)]" aria-hidden />
            </div>

            {stats === null ? (
              <ul className="space-y-3">
                {[0, 1, 2, 3].map((i) => (
                  <li key={i} className="border-b border-[var(--rule)] pb-4">
                    <Skeleton className="h-4 w-40" />
                    <Skeleton className="mt-2.5 h-3 w-full" />
                    <Skeleton className="mt-2 h-3 w-24" />
                  </li>
                ))}
              </ul>
            ) : (
              <ul>
                {stats.recentRepos.map((repo) => {
                  const pushed = timeAgo(repo.pushedAt);
                  return (
                    // The divider is on the <li>, not the row — see .hl-row in
                    // globals.css: the row translates on hover and would drag
                    // its own border with it.
                    <li key={repo.name} className="border-b border-[var(--rule)]">
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hl-group hl-row block py-4"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <p className="link-underline min-w-0 truncate text-sm font-medium">
                            {repo.name}
                          </p>
                          <span className="flex shrink-0 items-center gap-2 text-xs tabular-nums text-[var(--muted)]">
                            {pushed}
                            <ExternalLink size={12} className="hl-arrow-ne" aria-hidden />
                          </span>
                        </div>

                        {repo.description && (
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
                            {repo.description}
                          </p>
                        )}

                        <div className="mt-3 flex items-center gap-4 text-xs text-[var(--muted)]">
                          {repo.language && (
                            <span className="flex items-center gap-1.5">
                              <span
                                className="inline-block h-2 w-2 shrink-0 rounded-full"
                                style={{ background: langColor(repo.language) }}
                                aria-hidden
                              />
                              {repo.language}
                            </span>
                          )}
                          {/* Only rendered above zero — a row of "0" star counts
                              advertises the absence rather than the work. */}
                          {repo.stars > 0 && (
                            <span className="flex items-center gap-1">
                              <Star size={12} aria-hidden /> {repo.stars}
                            </span>
                          )}
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>
            )}
          </GlassCard>

          {/* Languages */}
          <GlassCard className="flex flex-col p-7" hover={false}>
            <p className="label mb-6">Top languages</p>

            {stats === null ? (
              <ul className="space-y-4">
                {[0, 1, 2, 3].map((i) => (
                  <li key={i}>
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="mt-2 h-1 w-full" />
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="space-y-4">
                {stats.topLanguages.map((lang) => {
                  const max = stats.topLanguages[0]?.count ?? 1;
                  return (
                    <li key={lang.name}>
                      <div className="mb-2 flex items-center justify-between gap-3 text-xs">
                        <span className="flex min-w-0 items-center gap-2">
                          <span
                            className="inline-block h-2 w-2 shrink-0 rounded-full"
                            style={{ background: langColor(lang.name) }}
                            aria-hidden
                          />
                          <span className="truncate">{lang.name}</span>
                        </span>
                        <span className="shrink-0 tabular-nums text-[var(--muted)]">
                          {lang.count}
                        </span>
                      </div>
                      <div className="h-1 overflow-hidden rounded-full bg-[var(--rule)]">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(lang.count / max) * 100}%`,
                            background: langColor(lang.name),
                          }}
                        />
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hl-group link-underline mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium"
            >
              <Github size={15} aria-hidden /> View full profile
              <ExternalLink size={12} className="hl-arrow-ne" aria-hidden />
            </a>
          </GlassCard>
        </div>

        {/* Contribution graph. The chart is a third-party image service, so it
            gets a real failure path: an empty card captioned "Contribution
            Graph" is worse than a single honest line. */}
        {chartFailed ? (
          <p className="mt-5 text-xs text-[var(--muted)]">
            Contribution graph unavailable —{" "}
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline font-medium text-[var(--foreground)]"
            >
              view it on GitHub
            </a>
            .
          </p>
        ) : (
          <GlassCard className="mt-5 p-7" hover={false}>
            <p className="label mb-6">Contribution graph</p>
            <div className="-mx-1 overflow-x-auto px-1">
              <img
                src={`https://ghchart.rshah.org/${CHART_HEX}/${siteConfig.githubUsername}`}
                alt={`GitHub contribution graph for ${siteConfig.githubUsername}`}
                className="w-full min-w-[560px]"
                loading="lazy"
                onError={() => setChartFailed(true)}
              />
            </div>
          </GlassCard>
        )}
      </div>
    </section>
  );
}
