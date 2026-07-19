// Featured projects + full case-study content for /projects/[slug] pages.

export type Project = {
  slug: string;
  title: string;
  tagline: string;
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
};

export const projects: Project[] = [
  {
    slug: "prolance",
    title: "Prolance",
    tagline: "Freelance services marketplace connecting clients with creators",
    image: "/images/project-prolance.png",
    tech: ["React", "Node.js", "Express", "MongoDB", "Tailwind", "Razorpay"],
    github: "https://github.com/mahesh123-pro",
    live: "",
    featured: true,
    accent: "#7c3aed",
    problem:
      "Independent creators offering services like web development, design, and video editing had no simple platform to showcase offerings, receive orders, and get paid — most relied on scattered WhatsApp chats and manual invoicing.",
    solution:
      "Prolance is a full marketplace where creators publish service listings with tiered pricing, clients place and track orders, and payments flow through an integrated gateway. An admin dashboard manages disputes, categories, and payouts.",
    features: [
      "Service listings with tiered packages and media galleries",
      "Order lifecycle: request → in progress → delivery → review",
      "Secure payment integration with order escrow flow",
      "Realtime chat between client and freelancer",
      "Reviews, ratings, and seller levels",
      "Admin dashboard with analytics",
    ],
    architecture:
      "React SPA frontend with a Node.js/Express REST API and MongoDB. JWT auth with role-based access (client, seller, admin). Media stored on cloud object storage; payments handled via gateway webhooks that drive order state transitions.",
    results:
      "Launched as a working product with real service categories (web development, design, photo/video editing) and an end-to-end order flow, cutting manual coordination to zero for onboarded creators.",
    timeline: "3 months — solo design, development, and deployment",
    lessons: [
      "Payment webhooks need idempotency — duplicate events broke order states until I added event de-duplication.",
      "Modeling the order state machine explicitly up front made the UI dramatically simpler.",
    ],
    future: [
      "Seller analytics dashboard with earnings projections",
      "AI-assisted service description writing",
    ],
    screenshots: ["/images/project-prolance.png", "/images/work-1.png", "/images/work-2.png"],
  },
  {
    slug: "visaensure",
    title: "VisaEnsure",
    tagline: "Immigration operations platform for a visa consultancy",
    image: "/images/project-visaensure.png",
    tech: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Tailwind"],
    github: "https://github.com/mahesh123-pro",
    live: "",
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
    screenshots: ["/images/project-visaensure.png", "/images/work-3.png"],
  },
  {
    slug: "manakrishi",
    title: "ManaKrishi",
    tagline: "Agri-tech platform helping farmers access market insights",
    image: "/images/project-drone.png",
    tech: ["React", "Node.js", "Firebase", "IoT", "Chart.js"],
    github: "https://github.com/mahesh123-pro",
    live: "",
    featured: true,
    accent: "#34d399",
    problem:
      "Small-scale farmers lacked timely access to crop prices, weather insights, and modern farming techniques — decisions were made on word-of-mouth, often at the cost of yield and income.",
    solution:
      "ManaKrishi brings market prices, weather-aware advisories, and crop guidance into one simple, regional-language-friendly app, with drone and IoT sensor data feeding field-level insights.",
    features: [
      "Daily mandi (market) price tracking by crop and region",
      "Weather-based crop advisories",
      "IoT sensor dashboard for soil moisture and field conditions",
      "Drone survey imagery for crop health monitoring",
      "Simple, low-bandwidth UI designed for rural connectivity",
    ],
    architecture:
      "React frontend with Firebase auth and Firestore for realtime data. Node.js ingestion service pulls market feeds; IoT sensors push readings via MQTT to a lightweight broker, visualized with Chart.js dashboards.",
    results:
      "Piloted with a local farming community — farmers checked prices before selling and reported better negotiating positions at market.",
    timeline: "4 months — built with a two-person team",
    lessons: [
      "Designing for low bandwidth changes every decision — image sizes, offline caching, and font choices matter.",
      "Realtime data is only useful if the UI makes 'what should I do?' obvious.",
    ],
    future: [
      "AI crop disease detection from phone photos",
      "Voice-first interface in regional languages",
    ],
    screenshots: ["/images/project-drone.png", "/images/project-ai.png"],
  },
  {
    slug: "portfolio",
    title: "This Portfolio",
    tagline: "Interactive 3D portfolio built with Next.js and Three.js",
    image: "/images/project-uiux.png",
    tech: ["Next.js", "TypeScript", "Three.js", "R3F", "GSAP", "Framer Motion", "Tailwind"],
    github: "https://github.com/mahesh123-pro",
    live: "",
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
    screenshots: ["/images/project-uiux.png", "/images/work-4.png"],
  },
  {
    slug: "cloud-deployments",
    title: "Cloud Infrastructure Projects",
    tagline: "Production deployments and automation on AWS and Azure",
    image: "/images/project-content.png",
    tech: ["AWS", "Azure", "GitHub Actions", "Docker", "Nginx"],
    github: "https://github.com/mahesh123-pro",
    live: "",
    featured: false,
    accent: "#f59e0b",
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
    screenshots: ["/images/project-content.png"],
  },
  {
    slug: "ai-experiments",
    title: "AI Experiments",
    tagline: "LLM-powered tools and AI integrations",
    image: "/images/project-ai.png",
    tech: ["Python", "LLM APIs", "Node.js", "React"],
    github: "https://github.com/mahesh123-pro",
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
    screenshots: ["/images/project-ai.png"],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
