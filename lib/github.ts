// Client-side fetchers for the public GitHub API with graceful fallbacks.

import { siteConfig } from "./config";
import { projects } from "./data/projects";

export type GitHubRepo = {
  name: string;
  description: string | null;
  stars: number;
  language: string | null;
  url: string;
  /** ISO timestamp of the last push, or null when we only have curated data. */
  pushedAt: string | null;
};

export type GitHubStats = {
  followers: number;
  publicRepos: number;
  totalStars: number;
  topLanguages: { name: string; count: number }[];
  recentRepos: GitHubRepo[];
  live: boolean; // false when using fallback data
};

// These repos mostly have no `description` set on GitHub. Rendering "No
// description" four times running is worse than reusing the tagline already
// written for the same project in projects.ts, so we backfill from there.
const TAGLINE_BY_REPO = new Map(
  projects
    .filter((p) => p.github)
    .map((p) => [normalizeRepoUrl(p.github!), p.tagline] as const),
);

function normalizeRepoUrl(url: string) {
  return url.replace(/\/+$/, "").toLowerCase();
}

function describeRepo(url: string, apiDescription: string | null) {
  return apiDescription ?? TAGLINE_BY_REPO.get(normalizeRepoUrl(url)) ?? null;
}

// Curated stand-in list so the "Recent activity" panel is never an empty box.
// Real repos, real taglines — just no live timestamps behind them.
const FALLBACK_REPOS: GitHubRepo[] = projects
  .filter((p) => p.github)
  .slice(0, 4)
  .map((p) => ({
    name: p.github!.split("/").pop() ?? p.slug,
    description: p.tagline,
    stars: 0,
    language: p.tech[0] ?? null,
    url: p.github!,
    pushedAt: null,
  }));

// Shown when the unauthenticated GitHub API rate-limits (60 req/hr per IP,
// which does happen in practice). These are REAL figures captured from the
// public API on 2026-08-01 — the previous values here were invented and
// overstated followers and stars by roughly an order of magnitude.
// Re-capture with: curl -s https://api.github.com/users/mahesh123-pro
const FALLBACK: GitHubStats = {
  followers: 1,
  publicRepos: 38,
  totalStars: 2,
  topLanguages: [
    { name: "TypeScript", count: 18 },
    { name: "JavaScript", count: 5 },
    { name: "HTML", count: 4 },
    { name: "Python", count: 3 },
  ],
  recentRepos: FALLBACK_REPOS,
  live: false,
};

export async function fetchGitHubStats(): Promise<GitHubStats> {
  const user = siteConfig.githubUsername;
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${user}`),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=updated`),
    ]);
    if (!userRes.ok || !reposRes.ok) return FALLBACK;

    const userData = await userRes.json();
    const repos: {
      name: string;
      description: string | null;
      stargazers_count: number;
      language: string | null;
      html_url: string;
      pushed_at: string;
      fork: boolean;
    }[] = await reposRes.json();

    const own = repos.filter((r) => !r.fork);
    const totalStars = own.reduce((sum, r) => sum + r.stargazers_count, 0);

    const langCounts = new Map<string, number>();
    for (const r of own) {
      if (r.language) langCounts.set(r.language, (langCounts.get(r.language) ?? 0) + 1);
    }
    const topLanguages = [...langCounts.entries()]
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);

    // Ranked by last push, NOT by stars. The section is called "Live from my
    // keyboard" and promises real-time activity — and with every repo sitting
    // at 0–1 stars, star order was arbitrary noise dressed up as a ranking.
    const recentRepos = [...own]
      .sort((a, b) => Date.parse(b.pushed_at) - Date.parse(a.pushed_at))
      .slice(0, 5)
      .map((r) => ({
        name: r.name,
        description: describeRepo(r.html_url, r.description),
        stars: r.stargazers_count,
        language: r.language,
        url: r.html_url,
        pushedAt: r.pushed_at,
      }));

    return {
      followers: userData.followers ?? 0,
      publicRepos: userData.public_repos ?? own.length,
      totalStars,
      topLanguages,
      recentRepos,
      live: true,
    };
  } catch {
    return FALLBACK;
  }
}
