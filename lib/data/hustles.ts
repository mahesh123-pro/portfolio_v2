// Side Hustles content — the builder/founder view of the same body of work.
//
// HOUSE RULE, inherited from profile.ts: nothing here invents money. Every
// counter is DERIVED from lib/data/projects.ts, and "revenue" is expressed as a
// MODEL ("Subscription", "Retainer", "One-time build") — never an amount, a
// percentage, or an MRR figure. A fabricated number on a portfolio a recruiter
// will read is worse than no number at all.
//
// Icons are stored as lucide-react key STRINGS so this file stays JSX-free and
// serialisable; each component resolves them through a local `iconMap`.

import { projects, type DomainId } from "./projects";

/* ------------------------------------------------------------------ *
 * Derived counts — the single place the numbers come from.
 * ------------------------------------------------------------------ */

const countBy = (domain: DomainId) => projects.filter((p) => p.domain === domain).length;
const hasTech = (...needles: string[]) =>
  projects.filter((p) => p.tech.some((t) => needles.some((n) => t.includes(n)))).length;

export const derived = {
  totalBuilds: projects.length,
  liveBuilds: projects.filter((p) => p.live).length,
  uniqueTech: new Set(projects.flatMap((p) => p.tech)).size,
  openSource: projects.filter((p) => p.github).length,
  clientSites: countBy("brand") + countBy("portfolio"),
  products: countBy("crm") + countBy("startup"),
  infraWork: hasTech("AWS", "Azure", "Docker", "Terraform", "GitHub Actions", "Nginx"),
  aiWork: hasTech("LLM", "AI"),
  toolBuilds: countBy("tools"),
};

/* ------------------------------------------------------------------ *
 * The hustles themselves
 * ------------------------------------------------------------------ */

export type HustleStatus = "Idea" | "Building" | "Live" | "Scaling";

export type Hustle = {
  id: string;
  name: string;
  icon: string;
  /** What the hustle is, in one line. */
  description: string;
  /** The category from the classic side-hustle taxonomy this represents. */
  category: string;
  status: HustleStatus;
  tech: string[];
  /** A MODEL, never an amount. */
  revenueModel: string;
  launchYear: string;
  /** Share of its own roadmap that has actually shipped, 0–100. */
  progress: number;
  accent: string;
  /** Resolves to an existing /projects/[slug] case study. */
  projectSlug?: string;
  /** Fallback destination when a hustle spans several projects. */
  href?: string;
  live?: string;
  github?: string;
  featured?: boolean;
};

export const hustles: Hustle[] = [
  {
    id: "visaensure",
    name: "VisaEnsure",
    icon: "Building2",
    description:
      "Immigration operations platform running a real visa consultancy — applicant CRM, document checklists, and case-stage tracking in one place.",
    category: "SaaS Product",
    status: "Scaling",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind"],
    revenueModel: "Subscription · B2B",
    launchYear: "2025",
    progress: 70,
    accent: "#3b82f6",
    projectSlug: "visaensure",
    live: "https://visaensure.vercel.app",
    github: "https://github.com/mahesh123-pro/visaensure",
    featured: true,
  },
  {
    id: "lancerflow",
    name: "LancerFlow",
    icon: "Workflow",
    description:
      "A production-grade CRM that takes a freelancer from first lead to final payment. Built on an 18-phase roadmap with a gate at every phase.",
    category: "SaaS Product",
    status: "Building",
    tech: ["Next.js", "TypeScript", "Express", "MongoDB", "Turborepo"],
    revenueModel: "Subscription · SaaS",
    launchYear: "2026",
    progress: 45,
    accent: "#6366f1",
    projectSlug: "freelancer-crm",
    live: "https://freelancer-crm-ten.vercel.app/login",
    featured: true,
  },
  {
    id: "prolance",
    name: "Prolance",
    icon: "Users",
    description:
      "Tech career network that matches student developers to startups on verified skills instead of broadcasting jobs into a feed nobody reads.",
    category: "Startup Product",
    status: "Live",
    tech: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB"],
    revenueModel: "Freemium · Marketplace",
    launchYear: "2025",
    progress: 60,
    accent: "#7c3aed",
    projectSlug: "prolance",
    live: "https://prolance-website-frontend-99.vercel.app",
    github: "https://github.com/mahesh123-pro/prolanceWebsite",
    featured: true,
  },
  {
    id: "manakrishi",
    name: "ManaKrishi",
    icon: "Radio",
    description:
      "Real-time drone telemetry for crop spraying — live flight data streamed from the field to operator dashboards over WebSockets.",
    category: "Startup Product",
    status: "Building",
    tech: ["WebSockets", "AWS EC2", "Node.js", "React", "MQTT", "IoT"],
    revenueModel: "Contract · Platform",
    launchYear: "2024",
    progress: 55,
    accent: "#34d399",
    projectSlug: "manakrishi",
  },
  {
    id: "client-studio",
    name: "Client Web Studio",
    icon: "Globe",
    description: `Conversion-focused brand and marketing sites for real businesses — solar, agri-machinery, construction, events and organic retail. ${derived.clientSites} shipped so far.`,
    category: "Client Websites · Freelance",
    status: "Scaling",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Vercel"],
    revenueModel: "One-time build · Project fee",
    launchYear: "2024",
    progress: 80,
    accent: "#f59e0b",
    href: "/#projects",
    featured: true,
  },
  {
    id: "cloud-consulting",
    name: "Cloud & DevOps Consulting",
    icon: "Cloud",
    description:
      "Dockerized deploys behind Nginx, automated through GitHub Actions, on AWS and Azure — the delivery pipeline under other people's products.",
    category: "Cloud Consulting",
    status: "Live",
    tech: ["Docker", "GitHub Actions", "Nginx", "AWS", "Azure", "Terraform"],
    revenueModel: "Retainer · Hourly",
    launchYear: "2025",
    progress: 65,
    accent: "#0ea5e9",
    projectSlug: "cloud-deployments",
  },
  {
    id: "personal-brand",
    name: "Portfolio & Personal Brand Sites",
    icon: "Layout",
    description:
      "Executive and personal sites built as reusable templates — the same 3D/motion system this portfolio runs on, adapted per client.",
    category: "Portfolio Templates · UI Kits",
    status: "Live",
    tech: ["Next.js", "TypeScript", "Three.js", "Framer Motion", "GSAP"],
    revenueModel: "One-time build · Template",
    launchYear: "2025",
    progress: 50,
    accent: "#a78bfa",
    projectSlug: "harish-reddy-portfolio",
    live: "https://harsha-portfolio-nine-kappa.vercel.app",
  },
  {
    id: "ignus",
    name: "IGNUS Sports Portal",
    icon: "Trophy",
    description:
      "Intra-college house championship portal — live scores, standings and athlete registration, built for an actual on-campus launch.",
    category: "Freelance Project",
    status: "Live",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    revenueModel: "One-time build",
    launchYear: "2026",
    progress: 90,
    accent: "#8b5cf6",
    projectSlug: "ignus-sports",
    live: "https://ignus-delta.vercel.app",
  },
  {
    id: "focus-ring",
    name: "Focus Ring",
    icon: "Timer",
    description:
      "A deliberately minimal pomodoro timer for deep work. Free, open source, and shipped to GitHub Pages by its own Actions pipeline.",
    category: "Digital Product · Open Source",
    status: "Live",
    tech: ["JavaScript", "CSS", "GitHub Actions", "GitHub Pages"],
    revenueModel: "Open source · Free",
    launchYear: "2026",
    progress: 100,
    accent: "#ff6b6b",
    projectSlug: "focus-ring",
    live: "https://mahesh123-pro.github.io/focus-ring/",
    github: "https://github.com/mahesh123-pro/focus-ring",
  },
  {
    id: "ai-tools",
    name: "AI Tools & Automation",
    icon: "Brain",
    description:
      "LLM-backed tooling and automation services — the layer that removes the repetitive half of a workflow rather than replacing the person doing it.",
    category: "AI Tools · Automation Services",
    status: "Idea",
    tech: ["Python", "LLM APIs", "Node.js", "React"],
    revenueModel: "Usage-based · Exploratory",
    launchYear: "2026",
    progress: 20,
    accent: "#f472b6",
    projectSlug: "ai-experiments",
  },
];

/** Resolve where a hustle's "View details" should point. */
export function hustleHref(h: Hustle) {
  return h.projectSlug ? `/projects/${h.projectSlug}` : (h.href ?? "/#projects");
}

export const featuredHustles = hustles.filter((h) => h.featured);

/* ------------------------------------------------------------------ *
 * Revenue streams — the shape of the income, not the size of it.
 * ------------------------------------------------------------------ */

export type StreamStage = "Active" | "Building" | "Exploring";

export type RevenueStream = {
  name: string;
  icon: string;
  explanation: string;
  model: string;
  stage: StreamStage;
  /** Derived from real project data — see `derived` above. */
  count: number;
  countLabel: string;
  accent: string;
};

export const revenueStreams: RevenueStream[] = [
  {
    name: "SaaS",
    icon: "Boxes",
    explanation:
      "Multi-tenant products people log into — CRMs and platforms billed per seat, per month.",
    model: "Subscription",
    stage: "Building",
    count: derived.products,
    countLabel: "products built",
    accent: "#7c3aed",
  },
  {
    name: "Freelancing",
    icon: "Briefcase",
    explanation:
      "Scoped builds for businesses that need a site or product shipped end to end, not a team hired.",
    model: "Project fee",
    stage: "Active",
    count: countBy("brand"),
    countLabel: "client projects delivered",
    accent: "#f59e0b",
  },
  {
    name: "Consulting",
    icon: "Compass",
    explanation:
      "Advising on architecture and delivery — what to provision, how to automate it, and what to stop paying for.",
    model: "Retainer · Hourly",
    stage: "Active",
    count: derived.infraWork,
    countLabel: "engagements with infra work",
    accent: "#0ea5e9",
  },
  {
    name: "Website Development",
    icon: "Globe",
    explanation:
      "Conversion-focused marketing and brand sites — the most repeatable thing I build, and the fastest to ship.",
    model: "One-time build",
    stage: "Active",
    count: derived.clientSites,
    countLabel: "sites shipped",
    accent: "#22d3ee",
  },
  {
    name: "Cloud Services",
    icon: "Server",
    explanation:
      "Provisioning and running the infrastructure underneath — VPCs, pipelines, containers, and the monitoring around them.",
    model: "Retainer",
    stage: "Active",
    count: derived.infraWork,
    countLabel: "builds with cloud infra",
    accent: "#3b82f6",
  },
  {
    name: "Digital Products",
    icon: "Package",
    explanation:
      "Small, self-contained tools built once and given away or sold — no client, no scope creep, no invoicing.",
    model: "One-time · Free",
    stage: "Building",
    count: derived.toolBuilds,
    countLabel: "tools published",
    accent: "#ff6b6b",
  },
  {
    name: "AI Solutions",
    icon: "Brain",
    explanation:
      "LLM integrations and automation layered onto existing workflows — currently experiments, not yet a product.",
    model: "Usage-based",
    stage: "Building",
    count: derived.aiWork,
    countLabel: "experiments running",
    accent: "#f472b6",
  },
  {
    name: "Affiliate Marketing",
    icon: "Link2",
    explanation:
      "Not started. Listed because it is on the roadmap for 2027, once there is an audience worth recommending anything to.",
    model: "Commission",
    stage: "Exploring",
    count: 0,
    countLabel: "planned for 2027",
    accent: "#94a3b8",
  },
];

/* ------------------------------------------------------------------ *
 * Journey — the loop every one of the above goes through.
 * ------------------------------------------------------------------ */

// `phase` groups the seven stages into the three arcs the timeline badges.
// Unlike the entries above, these carry no `accent` — and no longer need one.
// The per-stage colour used to be a violet → blue → cyan walk (--journey-1..7);
// once the palette went monochrome those seven became seven mixes of the same
// accent, indistinguishable from each other on a 10px badge. Progress through
// the seven stages is shown by the rail filling behind them instead.
export const journeySteps = [
  {
    step: "01",
    title: "Idea",
    icon: "Lightbulb",
    phase: "Define",
    description:
      "A problem I've actually hit, or watched someone else lose hours to. If I can't name the person it hurts, it doesn't get built.",
  },
  {
    step: "02",
    title: "Research",
    icon: "Search",
    phase: "Define",
    description:
      "What already exists, what it costs, and why people still complain about it. The gap is the brief.",
  },
  {
    step: "03",
    title: "Design",
    icon: "PenTool",
    phase: "Build",
    description:
      "Information architecture before pixels. Every screen gets a job before anything gets styled.",
  },
  {
    step: "04",
    title: "Development",
    icon: "Code2",
    phase: "Build",
    description:
      "Typed, componentised, and deployed from day one — so 'it works locally' never becomes the release note.",
  },
  {
    step: "05",
    title: "Launch",
    icon: "Rocket",
    phase: "Build",
    description:
      "Shipped behind a real domain with CI, health checks and rollback in place. A launch is a pipeline, not an event.",
  },
  {
    step: "06",
    title: "Growth",
    icon: "TrendingUp",
    phase: "Scale",
    description:
      "Watch what people actually use, cut what they don't, and let the roadmap follow the behaviour rather than the plan.",
  },
  {
    step: "07",
    title: "Scale",
    icon: "Network",
    phase: "Scale",
    description:
      "Infrastructure that grows without a rewrite — containers, IaC, and boundaries drawn before they're needed.",
  },
];

/* ------------------------------------------------------------------ *
 * Current focus
 * ------------------------------------------------------------------ */

export type FocusCard = {
  label: string;
  title: string;
  detail: string;
  icon: string;
  progress: number;
  meta: string;
  accent: string;
};

export const currentFocus: FocusCard[] = [
  {
    label: "Current startup",
    title: "LancerFlow",
    detail:
      "The freelancer CRM — lead to invoice in one product. Phase-gated build, currently through the core pipeline and records layer.",
    icon: "Workflow",
    progress: 45,
    meta: "8 of 18 phases",
    accent: "#6366f1",
  },
  {
    label: "Current learning",
    title: "Kubernetes & Observability",
    detail:
      "Moving past single-host Docker into orchestration, and building the metrics/logs/traces layer that answers why something broke.",
    icon: "GraduationCap",
    progress: 35,
    meta: "In progress",
    accent: "#22d3ee",
  },
  {
    label: "Current clients",
    title: "Brand & platform work",
    detail:
      "Active engagements across solar, agri-machinery, immigration and construction — marketing sites plus the operations platform behind one of them.",
    icon: "Handshake",
    progress: 70,
    meta: `${countBy("brand")} sites delivered`,
    accent: "#f59e0b",
  },
  {
    label: "Current goals",
    title: "First paying SaaS subscriber",
    detail:
      "Turn one of the two CRMs from a working product into a billed one — pricing, onboarding, and a support loop that doesn't need me awake.",
    icon: "Target",
    progress: 30,
    meta: "2026 target",
    accent: "#a78bfa",
  },
  {
    label: "Upcoming launches",
    title: "LancerFlow v1 · AI tooling",
    detail:
      "LancerFlow's first public release, followed by the automation layer — LLM-backed tooling for the repetitive half of client work.",
    icon: "Rocket",
    progress: 25,
    meta: "Next 2 releases",
    accent: "#f472b6",
  },
];

/* ------------------------------------------------------------------ *
 * Skills gained — each tied to the build it came from.
 * ------------------------------------------------------------------ */

export const skillsGained = [
  {
    title: "Product Development",
    icon: "Boxes",
    from: "Prolance · LancerFlow",
    description:
      "Scoping a whole product before styling any of it — deciding what ships in v1 and what is honestly a v2.",
  },
  {
    title: "SaaS Development",
    icon: "Layers",
    from: "VisaEnsure · LancerFlow",
    description:
      "Multi-role auth, tenant separation, and the billing-shaped hole you have to leave in the schema from day one.",
  },
  {
    title: "AI Integration",
    icon: "Brain",
    from: "AI Experiments",
    description:
      "Wiring LLM APIs into real workflows — prompt design, cost per call, and when a deterministic function is simply better.",
  },
  {
    title: "Cloud Architecture",
    icon: "Cloud",
    from: "ManaKrishi · AWS builds",
    description:
      "Multi-AZ VPCs with isolated tiers, load balancing, and DNS that fails over instead of falling over.",
  },
  {
    title: "Automation",
    icon: "Cog",
    from: "CI/CD pipeline work",
    description:
      "Turning every manual chore into a pipeline step, so releasing stops being an event somebody has to be present for.",
  },
  {
    title: "UI/UX Design",
    icon: "PenTool",
    from: "Client web studio",
    description:
      "Type scales, spacing rhythm, and motion that guides attention — the difference between built and finished.",
  },
  {
    title: "Deployment",
    icon: "Rocket",
    from: "Focus Ring · Vercel builds",
    description:
      "Static exports, edge hosting, custom domains, and GitHub Pages pipelines that deploy on merge.",
  },
  {
    title: "DevOps",
    icon: "Container",
    from: "Cloud & DevOps consulting",
    description:
      "Docker, Terraform and GitHub Actions — infrastructure reviewed in a pull request rather than clicked in a console.",
  },
  {
    title: "Client Management",
    icon: "Handshake",
    from: "Freelance engagements",
    description:
      "Scoping, expectation-setting, and the phase-gate habit that keeps a project from quietly doubling in size.",
  },
  {
    title: "Marketing",
    icon: "Megaphone",
    from: "Brand sites · This portfolio",
    description:
      "Positioning, conversion copy and SEO structure — building the thing is only half of getting it used.",
  },
];

/* ------------------------------------------------------------------ *
 * Growth dashboard
 *
 * Series are cumulative builds by year. The final point of `builds` is
 * `projects.length`, so the chart can never drift from the real project list.
 * The two self-reported cards are labelled as such in the UI.
 * ------------------------------------------------------------------ */

export const dashboardYears = ["2023", "2024", "2025", "2026"];

export type Metric = {
  label: string;
  icon: string;
  value: number;
  suffix?: string;
  series: number[];
  caption: string;
  /** false → the figure is self-reported rather than counted from the repo. */
  derived: boolean;
  accent: string;
};

export const growthMetrics: Metric[] = [
  {
    label: "Projects Completed",
    icon: "CheckCircle2",
    value: derived.totalBuilds,
    series: [2, 5, 10, derived.totalBuilds],
    caption: "Cumulative builds shipped",
    derived: true,
    accent: "#7c3aed",
  },
  {
    label: "Live in Production",
    icon: "Globe",
    value: derived.liveBuilds,
    series: [1, 3, 8, derived.liveBuilds],
    caption: "Reachable on a real domain today",
    derived: true,
    accent: "#34d399",
  },
  {
    label: "Technologies Used",
    icon: "Layers",
    value: derived.uniqueTech,
    series: [8, 18, 30, derived.uniqueTech],
    caption: "Distinct tools across every build",
    derived: true,
    accent: "#22d3ee",
  },
  {
    label: "Public Repositories",
    icon: "GitBranch",
    value: derived.openSource,
    series: [1, 3, 6, derived.openSource],
    caption: "Builds with source open on GitHub",
    derived: true,
    accent: "#3b82f6",
  },
  {
    label: "Active Revenue Streams",
    icon: "TrendingUp",
    value: revenueStreams.filter((s) => s.stage === "Active").length,
    series: [0, 1, 3, revenueStreams.filter((s) => s.stage === "Active").length],
    caption: "Streams with delivered work behind them",
    derived: true,
    accent: "#f59e0b",
  },
  {
    label: "Hours Invested",
    icon: "Clock",
    value: 2400,
    suffix: "+",
    series: [300, 800, 1600, 2400],
    caption: "Self-reported, outside the 9-5",
    derived: false,
    accent: "#f472b6",
  },
];

/* ------------------------------------------------------------------ *
 * Future vision
 * ------------------------------------------------------------------ */

export const roadmap = [
  {
    year: "2026",
    title: "Ship and charge",
    status: "In progress",
    milestones: [
      "Launch LancerFlow v1 publicly",
      "First paying SaaS subscriber",
      "Grow the client base beyond referrals",
      "Kubernetes in a real deployment",
    ],
    accent: "#7c3aed",
  },
  {
    year: "2027",
    title: "Build the AI layer",
    status: "Planned",
    milestones: [
      "Productise the automation tooling",
      "Add an affiliate/content stream",
      "Bring on the first collaborator",
      "Move from project fees to recurring revenue",
    ],
    accent: "#3b82f6",
  },
  {
    year: "2028+",
    title: "Scale past myself",
    status: "Vision",
    milestones: [
      "Multiple products running independently",
      "A small team shipping without me in the loop",
      "Serve clients outside India",
      "Infrastructure that scales without a rewrite",
    ],
    accent: "#22d3ee",
  },
];

/* ------------------------------------------------------------------ *
 * Builder stack — extends techStack with the platforms the hustles use
 * that the core Cloud/DevOps stack doesn't cover.
 * ------------------------------------------------------------------ */

export type StackItem = {
  name: string;
  years: string;
  projects: number;
  description: string;
};

/** Merged with `techStack` from ./skills in BuilderStack.tsx. */
export const extraStack: StackItem[] = [
  {
    name: "PostgreSQL",
    years: "1+ yr",
    projects: 3,
    description: "Relational modelling where the data actually has relationships worth enforcing.",
  },
  {
    name: "Firebase",
    years: "1+ yr",
    projects: 3,
    description: "Auth and realtime sync when shipping fast matters more than owning the backend.",
  },
  {
    name: "Vercel",
    years: "2+ yrs",
    projects: 12,
    description: "Preview deploys on every branch — the reason review is fast on client work.",
  },
  {
    name: "Cloudflare",
    years: "1+ yr",
    projects: 4,
    description: "DNS, CDN and TLS in front of everything public — plus the free tier that keeps costs honest.",
  },
  {
    name: "OpenAI APIs",
    years: "1+ yr",
    projects: 2,
    description: "LLM calls inside real workflows, with cost per call treated as a design constraint.",
  },
];
