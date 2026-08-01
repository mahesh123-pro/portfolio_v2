// Featured projects + full case-study content for /projects/[slug] pages.

// Projects are segregated by the kind of build, so a visitor can jump straight
// to the category that matches what they're looking for.
//
// ORDER MATTERS: Projects.tsx renders groups in this array's order and builds
// the filter chips from it, so the first entry is what a visitor sees first.
// `featured` only sorts *within* a group — it does not promote across groups.
export const DOMAINS = [
  {
    id: "cloud",
    label: "Cloud & DevOps",
    description: "Infrastructure, delivery pipelines, and the automation that keeps them reproducible.",
  },
  {
    id: "crm",
    label: "CRM & Operations Platforms",
    description: "Production software teams run on daily — pipelines, records, roles, and workflows.",
  },
  {
    id: "startup",
    label: "Startup Products",
    description: "Multi-user products built like ventures — networks, live platforms, and marketplaces.",
  },
  {
    id: "brand",
    label: "Business & Brand Sites",
    description: "Conversion-focused marketing and brand sites that sell and capture leads for real businesses.",
  },
  {
    id: "portfolio",
    label: "Portfolios & Personal Brand",
    description: "Personal and executive sites built to establish authority and showcase craft.",
  },
  {
    id: "tools",
    label: "Developer Tools",
    description: "Focused tools, experiments, and interactive experiences built for craft.",
  },
] as const;

export type DomainId = (typeof DOMAINS)[number]["id"];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  domain: DomainId;
  image: string;
  tech: string[];
  github?: string;
  live?: string;
  featured: boolean;
  accent: string;
  problem: string;
  solution: string;
  features: string[];
  architecture: string;
  results: string;
  timeline: string;
  lessons: string[];
  future: string[];
  screenshots: string[];
  howToUse?: string[];
  useCases?: string[];
  year?: string;
  role?: string;
  metrics?: { label: string; value: string }[];
  diagram?: string;
  // Gates the "Source" link. Without this, a project with no real repo still
  // rendered a Source button pointing at the bare GitHub profile — worse for a
  // reader than showing no link at all.
  repoStatus?: "public" | "private" | "none";
};

export const projects: Project[] = [
  {
    slug: "prolance",
    title: "Prolance",
    tagline: "Tech career networking platform connecting students, professionals, and startups",
    domain: "startup",
    image: "/images/shot-prolance.webp",
    tech: ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com/mahesh123-pro/prolanceWebsite",
    live: "https://prolance-website-frontend-99.vercel.app",
    featured: true,
    accent: "#7c3aed",
    problem:
      "Student developers and early-career engineers struggle to reach the startups that would hire them, while small teams have no efficient way to surface genuinely matched talent. Both sides fall back on cold outreach that mostly goes unanswered.",
    solution:
      "Prolance is an exclusive networking hub built around matching rather than broadcasting: profiles carry verified skills, startups post roles, and a skills analyzer scores fit so both sides see a short list of relevant matches instead of an endless feed.",
    features: [
      "Skill-matched job discovery for student and early-career developers",
      "Startup role posting with candidate fit scoring",
      "Community feed, events, and curated learning resources",
      "Profile skill analysis that surfaces match percentage",
      "Direct messaging and notifications between members",
      "Light and dark themes across the whole product",
    ],
    architecture:
      "Next.js App Router frontend in TypeScript with Tailwind and Shadcn UI, backed by an Express/Node.js API and MongoDB. Auth is JWT-based with role separation for members, recruiters, and admins; the frontend deploys to Vercel.",
    results:
      "Shipped as a working MVP with the full networking surface live — profiles, jobs, events, community, and resources — running publicly on Vercel.",
    timeline: "3 months — solo design, development, and deployment",
    lessons: [
      "Matching quality beats feed volume — showing five relevant roles converted better than showing fifty.",
      "Scaffolding the whole information architecture before styling kept the product coherent as sections were added.",
    ],
    future: [
      "Recruiter analytics on candidate pipelines",
      "AI-assisted profile and pitch writing",
    ],
    screenshots: ["/images/shot-prolance.webp"],
  },
  {
    slug: "visaensure",
    title: "VisaEnsure",
    tagline: "Immigration operations platform for a visa consultancy",
    domain: "crm",
    image: "/images/shot-visaensure.webp",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com/mahesh123-pro/visaensure",
    live: "https://visaensure.vercel.app",
    featured: true,
    accent: "#3b82f6",
    problem:
      "A visa consultancy managed hundreds of applicant files across spreadsheets and email threads — documents got lost, deadlines slipped, and clients had no visibility into their application status.",
    solution:
      "VisaEnsure centralizes the entire immigration workflow: applicant CRM, document collection with checklists, case stage tracking, and automated status updates to clients — one source of truth for consultants and applicants alike.",
    features: [
      "Applicant CRM with case stages and assigned consultants",
      "Document checklist per visa type with upload tracking",
      "Deadline reminders and SLA alerts",
      "Client portal showing live application status",
      "Role-based access for consultants, admins, and clients",
      "Audit trail of every case action",
    ],
    architecture:
      "Next.js App Router frontend with server actions, Node.js services, and MongoDB. Documents stored in cloud storage with signed URLs. Background jobs send reminder emails; every mutation writes to an audit log collection.",
    results:
      "Replaced the spreadsheet workflow for live consultancy operations — case lookup went from minutes to seconds and clients stopped calling for status updates.",
    timeline: "Ongoing — Phase 1 shipped, Phase 2 in development",
    lessons: [
      "Operations software lives or dies by the audit trail — build it from day one.",
      "Consultants adopt tools only when the first screen answers 'what needs my attention today?'",
    ],
    future: [
      "AI document verification and data extraction",
      "WhatsApp integration for client notifications",
    ],
    screenshots: ["/images/shot-visaensure.webp"],
  },
  {
    slug: "manakrishi",
    title: "ManaKrishi",
    tagline: "Real-time drone telemetry and field insights for agriculture",
    domain: "startup",
    image: "/images/shot-manakrishi.webp",
    tech: ["WebSockets", "AWS EC2", "Node.js", "React", "MQTT", "IoT", "Firebase"],
    repoStatus: "private",
    live: "",
    featured: true,
    accent: "#34d399",
    year: "2024 — Present",
    role: "Backend & cloud — telemetry pipeline and VPC design",
    problem:
      "Drone-based crop spraying gave operators no live picture of what was happening in the field. Telemetry arrived after the fact, so a bad run could not be corrected while it was still running — and the farmer records and IoT streams behind it had no network isolation.",
    solution:
      "A real-time telemetry backend that streams flight data from drone transponders straight to operator dashboards over WebSockets, running on AWS EC2 inside a multi-tier VPC that keeps farmer records and device traffic on isolated subnets.",
    features: [
      "Live drone telemetry streamed to operator dashboards over WebSockets",
      "Multi-tier VPC with isolated subnets and least-privilege IAM for farmer and device data",
      "IoT sensor ingestion for soil moisture and field conditions",
      "Drone survey imagery for crop health monitoring",
      "Market price tracking and weather-aware advisories for farmers",
      "Low-bandwidth UI designed for rural connectivity",
    ],
    architecture:
      "Node.js WebSocket service on AWS EC2 inside a multi-tier VPC — public subnet for the load balancer, private subnets for application and data tiers, with security groups and least-privilege IAM between them. Drone transponders and IoT sensors publish over MQTT to a lightweight broker; a React frontend renders live telemetry, with Firebase handling auth and Firestore backing the farmer-facing data.",
    results:
      "Operators see flight data live instead of reviewing it afterwards, and the platform piloted with a local farming community where farmers checked prices before selling.",
    timeline: "Ongoing — built with a small team",
    lessons: [
      "Streaming telemetry is a network problem before it is a UI problem — subnet layout and security groups shaped the design more than the dashboard did.",
      "Designing for low bandwidth changes every decision — payload size, offline caching, and font choices all matter.",
    ],
    future: [
      "AI crop disease detection from phone photos",
      "Voice-first interface in regional languages",
    ],
    screenshots: ["/images/shot-manakrishi.webp"],
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    tagline: "Interactive 3D portfolio built with Next.js and Three.js",
    domain: "portfolio",
    image: "/images/shot-portfolio.webp",
    tech: ["Next.js", "TypeScript", "Three.js", "R3F", "GSAP", "Framer Motion", "Tailwind"],
    github: "https://github.com/mahesh123-pro/portfolio_v2",
    live: "https://portfolio-v2-kappa-ebon.vercel.app",
    featured: true,
    accent: "#22d3ee",
    problem:
      "A traditional portfolio can't demonstrate frontend engineering skill — a static list of projects says nothing about animation, 3D, performance, or attention to detail.",
    solution:
      "This site is the demonstration: a WebGL particle hero with mouse parallax, scroll-driven animations, a command palette, live GitHub data, and full case-study pages — all while targeting a 95+ Lighthouse score.",
    features: [
      "React Three Fiber hero scene with particles and dynamic lights",
      "GSAP ScrollTrigger + Framer Motion animation system",
      "Command palette (Ctrl+K) with keyboard shortcuts",
      "Live GitHub stats from the public API",
      "Smooth scrolling with Lenis and magnetic interactions",
      "Full SEO: metadata, Open Graph, JSON-LD, sitemap",
    ],
    architecture:
      "Next.js App Router with static generation for project pages. The 3D scene is dynamically imported client-side to keep initial load fast; content lives in typed data files so updating the site is a one-file edit.",
    results:
      "A portfolio that is itself the proof of skill — smooth 60fps animations with a lightweight first load.",
    timeline: "Built in focused sprints alongside client work",
    lessons: [
      "3D is a garnish, not the meal — capping particle counts and device pixel ratio keeps performance excellent.",
      "Centralizing content in data files makes a 'living' portfolio actually maintainable.",
    ],
    future: ["Blog with MDX case studies", "AI assistant trained on my project history"],
    screenshots: ["/images/shot-portfolio.webp"],
  },
  {
    slug: "freelancer-crm",
    title: "Freelancer CRM",
    tagline: "Production-grade CRM taking freelancers from lead to payment — live as LancerFlow",
    domain: "crm",
    image: "/images/shot-freelancer-crm.webp",
    tech: ["Next.js", "TypeScript", "Express", "MongoDB", "Turborepo", "pnpm"],
    repoStatus: "private",
    live: "https://freelancer-crm-ten.vercel.app/login",
    featured: true,
    accent: "#6366f1",
    problem:
      "Freelancers and small agencies juggle leads, quotes, projects, invoices, and payments across five different tools — deals slip through the cracks and getting paid means manual follow-up.",
    solution:
      "A single CRM covering the full freelance workflow: leads → quotes → projects → invoices → payments. Designed as a real SaaS product with an 18-phase spec, multi-tenant workspaces, and role-based access from day one.",
    features: [
      "Lead and client pipeline with stage tracking",
      "Versioned quotes and invoices — sent documents are immutable",
      "Integer-based money math (paise) to eliminate rounding bugs",
      "Multi-tenant workspaces with owner/admin/member roles",
      "One declarative RBAC permission matrix shared across the stack",
      "Consistent API envelope with typed error codes",
    ],
    architecture:
      "Turborepo monorepo: Express + TypeScript REST API, Next.js frontend, and a shared package holding enums, the RBAC matrix, and money utilities as a single source of truth. Every business query flows through a base repository scoped by workspace ID; MongoDB transactions guard multi-document writes.",
    results:
      "Foundations milestone shipped with full test coverage of the shared domain layer; auth, workspaces, and the leads pipeline in active development against approved phase specs.",
    timeline: "Ongoing — 18-phase roadmap with phase-gate approvals",
    lessons: [
      "Writing the spec before the code — every phase is an approved design doc, which kills scope drift.",
      "Putting enums, permissions, and money math in one shared package prevents the frontend and API from ever disagreeing.",
    ],
    future: [
      "PDF generation and email delivery for quotes and invoices",
      "Dashboard with revenue analytics and payment reminders",
    ],
    screenshots: ["/images/shot-freelancer-crm.webp"],
    howToUse: [
      "Open the live app (LancerFlow) and create your account, then sign in",
      "Set up your workspace and invite teammates with owner, admin, or member roles",
      "Add leads as enquiries come in and move them through the pipeline stages",
      "Convert a won lead into a client, then create a quote with line items",
      "Turn accepted quotes into projects and invoices, and record payments as they arrive",
    ],
    useCases: [
      "Freelancers who want leads, quotes, invoices, and payments in one tool instead of five",
      "Small agencies and studios managing multiple clients and projects at once",
      "Independent consultants who need versioned, immutable quotes and invoices for their records",
      "Any solo business tired of chasing payments through spreadsheets and email threads",
    ],
  },
  {
    slug: "focus-ring",
    title: "Focus Ring",
    tagline: "A beautifully minimal pomodoro timer for deep work",
    domain: "tools",
    image: "/images/shot-focus-ring.webp",
    tech: ["JavaScript", "HTML", "CSS", "GitHub Actions", "GitHub Pages"],
    github: "https://github.com/mahesh123-pro/focus-ring",
    live: "https://mahesh123-pro.github.io/focus-ring/",
    featured: true,
    accent: "#ff6b6b",
    problem:
      "Most pomodoro apps bury a simple timer under accounts, subscriptions, and cluttered UI — all you want is to start a focus session in one click.",
    solution:
      "Focus Ring is a zero-dependency pomodoro timer with an animated progress ring, focus/short-break/long-break modes, and a calm ambient design — it loads instantly and stays out of your way.",
    features: [
      "Animated SVG progress ring synced to the countdown",
      "Focus, short break, and long break modes with auto-cycling",
      "Configurable session lengths via a settings panel",
      "Ambient gradient design with zero framework overhead",
      "Deployed automatically to GitHub Pages on every push",
    ],
    architecture:
      "Vanilla JavaScript, HTML, and CSS with no build step — a deliberate exercise in restraint. A GitHub Actions workflow deploys the static app to GitHub Pages on every push to main.",
    results:
      "Live and free to use — instant load with a perfect Lighthouse performance score, and a daily driver for my own focus sessions.",
    timeline: "Weekend build, refined over iterations",
    lessons: [
      "No-framework builds sharpen fundamentals — state management and DOM updates by hand make you appreciate what frameworks solve.",
      "Small finished projects beat large unfinished ones for demonstrating craft.",
    ],
    future: ["Session stats and streaks stored locally", "Optional ambient soundscapes"],
    screenshots: ["/images/shot-focus-ring.webp"],
    howToUse: [
      "Open the live link — no install, no sign-up, it works instantly in any browser",
      "Pick a mode: Focus (25 min), Short Break, or Long Break",
      "Press Start and work until the ring completes — use the side buttons to reset or skip",
      "Adjust session lengths anytime from the settings (gear) icon",
      "Watch your Today, Day Streak, and All-Time counters grow as you finish sessions",
    ],
    useCases: [
      "Deep work sprints when coding, writing, or designing",
      "Students studying for exams with structured break cycles",
      "Remote workers who want a visual timer on a second screen",
      "Anyone using the Pomodoro technique without wanting another account or app install",
    ],
  },
  {
    slug: "elegance-events",
    title: "Elegance Events",
    tagline: "Lead-generation website for a premium event management agency",
    domain: "brand",
    image: "/images/shot-elegance-events.webp",
    tech: ["React", "Vite", "Tailwind", "Framer Motion", "Node.js", "MongoDB"],
    github: "https://github.com/mahesh123-pro/Event-Management-",
    live: "https://event-management-nine-chi.vercel.app",
    featured: true,
    accent: "#d4af37",
    problem:
      "A premium event management agency was losing enquiries to competitors with better-looking websites. Their existing presence didn't convey luxury, and every enquiry arrived as an untracked email.",
    solution:
      "A gold-and-cream luxury website built to convert: a filterable portfolio gallery, animated service breakdowns, and an enquiry system that stores every lead in a database with a secure admin console to manage them.",
    features: [
      "Premium gold and cream theme with Playfair Display typography",
      "Filterable gallery of past events",
      "Animated service sections with smooth scroll effects",
      "Enquiry form with backend storage — no more lost emails",
      "Secure admin dashboard for enquiries and gallery assets",
      "Fully responsive across mobile, tablet, and desktop",
    ],
    architecture:
      "React (Vite) frontend with Tailwind CSS, Framer Motion, and Lucide icons, backed by a Node.js API and MongoDB for enquiries and gallery content. Admin routes sit behind authentication; the frontend deploys to Vercel.",
    results:
      "The agency now has a presence that matches the events they run, and every enquiry lands in one dashboard instead of a shared inbox.",
    timeline: "Client project — designed, built, and deployed end to end",
    lessons: [
      "For luxury brands, typography and whitespace do more selling than any feature list.",
      "An admin console is what turns a brochure site into a tool the client actually opens daily.",
    ],
    future: ["Automated enquiry email notifications", "Package builder with instant quote estimates"],
    screenshots: ["/images/shot-elegance-events.webp"],
    useCases: [
      "Event agencies that need a portfolio site which also captures leads",
      "Any service business where the website has to look as premium as the service",
    ],
  },
  {
    slug: "krishiunnati",
    title: "KrishiUnnati",
    tagline: "Premium organic farm storefront with a full product catalogue",
    domain: "brand",
    image: "/images/shot-krishiunnati.webp",
    tech: ["Next.js", "TypeScript", "Tailwind", "Vercel"],
    github: "https://github.com/mahesh123-pro/krishiUnnati01",
    live: "https://krishi-unnati01.vercel.app",
    featured: true,
    accent: "#34d399",
    problem:
      "An organic farm selling heritage rice, cold-pressed oils, and stone-ground spices had no way to sell online — buyers had to call, and the brand story that justified premium pricing was never told.",
    solution:
      "A storefront that leads with the story: curated collections, a bespoke gifting flow, and product pages that explain the farming method behind each item — designed so the provenance sells the price.",
    features: [
      "Curated collections — rice, spices, millets, wooden-ghani oils, groceries",
      "Product catalogue with cart and bespoke gifting flow",
      "Farm story and provenance pages supporting premium positioning",
      "Trending and latest-harvest merchandising sections",
      "Responsive editorial layout with warm, natural design language",
    ],
    architecture:
      "Next.js and TypeScript with Tailwind CSS, deployed on Vercel. Catalogue content is data-driven so the farm can add seasonal harvests without touching layout code.",
    results:
      "The farm moved from phone-only orders to an online storefront that presents its heritage products the way a premium brand should.",
    timeline: "Client project — full design and build",
    lessons: [
      "For provenance-led products, the story pages convert better than the product grid.",
      "Warm, editorial design beats generic e-commerce templates when the price point is premium.",
    ],
    future: ["Payment gateway and order tracking", "Subscription boxes for seasonal harvests"],
    screenshots: ["/images/shot-krishiunnati.webp"],
    useCases: [
      "Farms and artisanal producers selling direct to consumers",
      "Premium D2C brands where provenance justifies the price",
    ],
  },
  {
    slug: "harish-reddy-portfolio",
    title: "Harish Reddy — Personal Brand Site",
    tagline: "Executive personal site for the founder of VisaEnsure",
    domain: "portfolio",
    image: "/images/shot-harish-portfolio.webp",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    github: "https://github.com/mahesh123-pro/harsha_portfolio",
    live: "https://harsha-portfolio-nine-kappa.vercel.app",
    featured: true,
    accent: "#0ea5e9",
    problem:
      "A global mobility strategist with 14+ years of experience had all his credibility locked inside his company's brand. Prospective clients researching him personally found nothing that conveyed his track record.",
    solution:
      "An executive personal site built around proof: animated counters for years, cases, countries, and university partners, plus destination coverage, success stories, and a direct consultation booking path.",
    features: [
      "Credibility-first hero with headline metrics",
      "Animated achievement counters — consultations, success rate, destinations",
      "Destination network and expertise breakdowns",
      "Success stories and insights sections",
      "Prominent 'Book Executive Consultation' conversion path",
      "Polished motion design throughout",
    ],
    architecture:
      "Next.js App Router with TypeScript, Tailwind CSS, and Framer Motion for scroll-driven animation. Content is data-driven so achievements and destinations update without layout changes. Deployed on Vercel.",
    results:
      "The founder now has a personal presence that establishes authority before the first call, separate from the company site.",
    timeline: "Client project — concept to deployment",
    lessons: [
      "Personal brand sites live or die on specific numbers — vague authority claims convince nobody.",
      "One clear conversion path beats five competing calls to action.",
    ],
    future: ["Case-study detail pages per destination", "Integrated consultation scheduling"],
    screenshots: ["/images/shot-harish-portfolio.webp"],
    useCases: [
      "Founders and consultants who need authority separate from their company brand",
      "Any expert whose sales process starts with a prospect googling their name",
    ],
  },
  {
    slug: "cloud-deployments",
    title: "Containerized CI/CD Pipeline",
    tagline: "Dockerized deploys behind Nginx, automated with GitHub Actions",
    domain: "cloud",
    image: "/images/shot-cloud-deployments.webp",
    tech: ["Docker", "GitHub Actions", "Nginx", "AWS", "Azure"],
    repoStatus: "none",
    live: "",
    featured: true,
    accent: "#f59e0b",
    role: "Solo — pipeline design and rollout across client projects",
    problem:
      "Client applications were deployed manually — SSH sessions, hand-edited configs, and no rollback story. Every release was risky and slow.",
    solution:
      "Standardized cloud deployment pipelines: containerized apps, GitHub Actions CI/CD, infrastructure documented as code, and zero-downtime releases behind Nginx.",
    features: [
      "CI/CD pipelines with automated tests and staged rollouts",
      "Dockerized services with health checks",
      "S3 + CloudFront static hosting patterns",
      "Monitoring and alerting baselines",
    ],
    architecture:
      "GitHub Actions builds and pushes images, deploys to EC2/ECS or Azure App Service, with Nginx reverse proxies and SSL automation. Secrets managed via platform vaults.",
    results:
      "Release time dropped from hours to minutes; rollbacks became a one-click operation.",
    timeline: "Evolved across multiple client projects",
    lessons: [
      "Boring, repeatable deployments are a feature clients feel immediately.",
    ],
    future: ["Terraform modules for repeatable client infrastructure"],
    screenshots: ["/images/shot-cloud-deployments.webp"],
  },
  {
    slug: "ai-experiments",
    title: "AI Experiments",
    tagline: "LLM-powered tools and AI integrations",
    domain: "tools",
    image: "/images/shot-ai-experiments.webp",
    tech: ["Python", "LLM APIs", "Node.js", "React"],
    repoStatus: "none",
    live: "",
    featured: false,
    accent: "#f472b6",
    problem:
      "Clients kept asking 'can AI do this for us?' — without prototypes, the answer stayed theoretical.",
    solution:
      "A series of focused AI prototypes: document Q&A over business files, AI content assistants, and chat interfaces wired to real product data — proving value before committing to builds.",
    features: [
      "Retrieval-augmented Q&A over uploaded documents",
      "AI writing assistant with brand-tone presets",
      "Chatbot integrations embedded into existing products",
    ],
    architecture:
      "Node.js/Python services calling LLM APIs with retrieval pipelines; React chat frontends with streaming responses.",
    results:
      "Two prototypes graduated into funded client features.",
    timeline: "Ongoing exploration",
    lessons: [
      "Prompt pipelines need the same rigor as code — versioning, evals, and fallbacks.",
    ],
    future: ["Agentic workflows for operations automation"],
    screenshots: ["/images/shot-ai-experiments.webp"],
  },
  {
    slug: "varahi-solarx",
    title: "Varahi SolarX",
    tagline: "Premium solar-energy company site — rooftop homes to megawatt plants",
    domain: "brand",
    image: "/images/shot-varahi-solarx.webp",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Vercel"],
    live: "https://varahisolar-z.vercel.app",
    featured: true,
    accent: "#f59e0b",
    problem:
      "Solar buyers can't tell a premium, certified installer from a fly-by-night one, and government subsidies like PM Surya Ghar are confusing. Quality installers keep losing deals to whoever answers the phone first.",
    solution:
      "A luxury-technology marketing site built to sell trust: certifications up front (MNRE, PM Surya Ghar, ISO 9001, BIS), a savings calculator, and clear solution paths for homes, businesses, industry and farms — every route ending in a free consultation.",
    features: [
      "Credential-first hero — MNRE, PM Surya Ghar, ISO & BIS badges",
      "Savings / ROI calculator that turns browsers into leads",
      "Solutions for residential, commercial, industrial & agricultural solar",
      "Solar water pumps (PM-KUSUM) and battery storage",
      "Company journey timeline and animated impact stats",
      "Premium dark, fully animated design language",
    ],
    architecture:
      "Next.js App Router with TypeScript, Tailwind CSS, and Framer Motion, deployed on Vercel. Solutions, stats, and the journey timeline are content-driven so the team can update figures without touching layout.",
    results:
      "A premium presence that positions Varahi as a trustworthy, subsidy-ready installer and routes high-intent visitors straight into consultations.",
    timeline: "Client project — design and frontend build",
    lessons: [
      "For high-consideration purchases, credentials and transparency convert better than product specs.",
      "A savings calculator is the single strongest lead magnet on an energy site.",
    ],
    future: [
      "Live subsidy calculator wired to per-state rules",
      "Customer portal for system monitoring and generation stats",
    ],
    screenshots: ["/images/shot-varahi-solarx.webp"],
    useCases: [
      "Solar and clean-energy companies needing a premium lead-generation presence",
      "Any high-trust service business where certifications drive the sale",
    ],
  },
  {
    slug: "ignus-sports",
    title: "IGNUS Sports Portal",
    tagline: "Intra-college house championship — live scores, standings & athlete registration",
    domain: "startup",
    image: "/images/shot-ignus.webp",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    live: "https://ignus-delta.vercel.app",
    featured: true,
    accent: "#8b5cf6",
    problem:
      "Campus sports ran on WhatsApp groups and paper scoresheets — live scores were lost, house standings were disputed, and athletes never knew when or where they were playing.",
    solution:
      "A single digital hub for the college championship: sideline live scoring, real-time house standings, fixtures, player statistics, and role-based dashboards for athletes, captains, coaches and scorers — every event played on campus between the houses.",
    features: [
      "Live scoring feed with real-time tickers synced to campus fans",
      "House championship standings with point rollups across sports",
      "Athlete registration, rosters, and player statistics",
      "Fixtures, scheduling, and grounds bookings",
      "Multi-role dashboards — athlete, captain, coach, and scorer",
      "House pages with mottos, leadership, and sport-by-sport splits",
    ],
    architecture:
      "Next.js App Router with TypeScript, Tailwind CSS, and Framer Motion. Live scores update in real time to spectator views, and each role is served an adaptive dashboard scoped to what that user can do.",
    results:
      "The campus championship's digital operating hub — one source of truth for scores, standings, fixtures, and registration.",
    timeline: "Real launch — built for an on-campus championship",
    lessons: [
      "Real-time standings only matter if scorers can input results from the sideline in seconds.",
      "Role-specific dashboards beat one crowded interface — an athlete and a scorer need different things.",
    ],
    future: [
      "Push notifications for fixtures and live match events",
      "Season archives and a permanent hall of fame",
    ],
    screenshots: ["/images/shot-ignus.webp"],
    useCases: [
      "Colleges and schools running inter-house or intramural sports",
      "Any tournament that needs live scoring, standings, and registration in one place",
    ],
  },
  {
    slug: "visaensure-website",
    title: "VisaEnsure — Website",
    tagline: "Marketing & lead-gen site for the visa consultancy — the public face of the platform",
    domain: "brand",
    image: "/images/shot-visaensure-website.webp",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion", "Vercel"],
    live: "https://visaensure02.vercel.app",
    featured: true,
    accent: "#f97316",
    problem:
      "The consultancy's credibility lived in reviews scattered across Google. Prospective students and workers researching them found no single, trustworthy place that explained services and destinations — or let them start.",
    solution:
      "A conversion-focused marketing site: guides for 50+ destination countries, visa-type breakdowns for study, work, PR, visitor and business, an eligibility checker, and a free-consultation flow — the client-facing front door to the VisaEnsure operations platform.",
    features: [
      "Guides for 50+ destination countries (US, Canada, UK, Australia, Germany…)",
      "Visa-type breakdowns per country — student, skilled, PR, graduate routes",
      "Eligibility checker to qualify visitors before the call",
      "Free-consultation booking as the primary conversion path",
      "Trust signals — 4.9★ rating, 1,200+ reviews, certified consultants",
      "Light and dark themes with polished motion throughout",
    ],
    architecture:
      "Next.js App Router with TypeScript, Tailwind CSS, and Framer Motion on Vercel. Country and visa content is data-driven, and the site pairs with the VisaEnsure CRM (a separate case study) that runs operations behind it.",
    results:
      "A premium public presence that turns searches into booked consultations and feeds qualified leads into the consultancy's CRM pipeline.",
    timeline: "Client project — marketing site, companion to the CRM",
    lessons: [
      "For immigration, specificity sells — country-by-country visa detail builds trust faster than generic promises.",
      "The marketing site and the operations CRM are one system; designing them to hand off cleanly matters.",
    ],
    future: [
      "Live eligibility scoring per visa program",
      "Multilingual destination guides",
    ],
    screenshots: ["/images/shot-visaensure-website.webp"],
    useCases: [
      "Immigration and study-abroad consultancies needing a lead-generation site",
      "Service businesses with many 'products' (here, destinations) to explain and rank",
    ],
  },
  {
    slug: "6s-greentech",
    title: "6S Green Tech",
    tagline: "Brand & product site for an agricultural-machinery manufacturer",
    domain: "brand",
    image: "/images/shot-6s-greentech.webp",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    live: "https://6sgreentech.vercel.app",
    featured: true,
    accent: "#22c55e",
    problem:
      "A maker of threshers, shredders, and chaff cutters sold entirely through word-of-mouth and dealer visits. With no digital catalog, farmers and prospective dealers couldn't see the range or reach the company.",
    solution:
      "A bold, dark-themed brand site that showcases the full machinery fleet with spec-style product cards, tells the company's vision and mission, and opens two channels: direct enquiries and a dealership-partner program.",
    features: [
      "Animated intro and a 'Real Impact' machinery showcase with spec cards",
      "Full catalog — threshers, shredders, chaff cutters, ploughs and more",
      "Enquiry form routed to the company inbox",
      "Dealership application to recruit regional partners",
      "Vision & mission story that frames the brand",
      "Contact with location, phone, and map details",
    ],
    architecture:
      "Next.js App Router with TypeScript, Tailwind CSS, and Framer Motion. The product catalog is data-driven so the fleet can grow without layout changes.",
    results:
      "A professional digital storefront that finally presents the full machinery range and opens a dealer-recruitment channel the business never had online.",
    timeline: "Client project — full design and build",
    lessons: [
      "For industrial products, a spec-forward 'operational' aesthetic builds credibility.",
      "A dealership call-to-action turns a brochure site into an actual growth channel.",
    ],
    future: [
      "Downloadable spec sheets per machine",
      "Dealer locator by region",
    ],
    screenshots: ["/images/shot-6s-greentech.webp"],
    useCases: [
      "Manufacturers and industrial brands needing a product showcase",
      "Businesses recruiting dealers or distributors through their site",
    ],
  },
  {
    slug: "rk-projects",
    title: "RK Projects",
    tagline: "Brand site for a civil-construction & heavy-machinery company",
    domain: "brand",
    image: "/images/shot-rk-projects.webp",
    tech: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    live: "https://rkprojects.vercel.app",
    featured: true,
    accent: "#eab308",
    problem:
      "A civil-construction and machinery firm competing for serious infrastructure contracts looked small online. Decision-makers researching contractors found nothing that conveyed scale, capability, or reliability.",
    solution:
      "A bold, industrial brand site built to win bigger contracts: clear service lines (building, roads, heavy machinery), a machinery catalog, credibility metrics, and a direct 'Get a Quote' path.",
    features: [
      "Industrial hero with a prominent 'Get a Quote' path",
      "Service lines — building construction, road infrastructure, heavy machinery",
      "Machinery & equipment catalog (threshers, shredders, rotavators…)",
      "Credibility stats — projects delivered and years of experience",
      "Enquiry and contact flow for new work",
      "Heavy, confident visual language suited to infrastructure",
    ],
    architecture:
      "Next.js App Router with TypeScript, Tailwind CSS, and Framer Motion. Services and machinery are data-driven so the catalog stays easy to extend.",
    results:
      "A presence that matches the scale of the projects RK bids for, with one clear path from visitor to quote request.",
    timeline: "Client project — design and build",
    lessons: [
      "For B2B and infrastructure, conveying scale and reliability up front matters more than visual flourish.",
      "One decisive 'Get a Quote' path outperforms five competing calls to action.",
    ],
    future: [
      "Completed-project portfolio with case studies",
      "Machinery spec-sheet downloads",
    ],
    screenshots: ["/images/shot-rk-projects.webp"],
    useCases: [
      "Construction and industrial firms bidding for larger contracts",
      "B2B companies that need to convey scale and win trust fast",
    ],
  },
];


export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
