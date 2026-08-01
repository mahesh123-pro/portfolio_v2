// Skill categories rendered as animated orbit rings in the Skills section.

export type SkillCategory = {
  name: string;
  color: string; // ring accent color
  skills: string[];
};

// Exactly six categories — Skills.tsx renders these on an `lg:grid-cols-3`
// grid, so six fills two clean rows and a seventh would leave a ragged one.
// Cloud & Infra leads; keep it that way.
export const skillCategories: SkillCategory[] = [
  {
    name: "Cloud & Infra",
    color: "#f59e0b",
    skills: ["AWS", "EC2", "S3", "VPC", "IAM", "RDS", "Route 53", "Azure"],
  },
  {
    name: "DevOps",
    color: "#3b82f6",
    skills: ["Terraform", "Docker", "GitHub Actions", "CI/CD", "Nginx", "Vercel"],
  },
  {
    name: "Systems",
    color: "#22d3ee",
    skills: ["Linux", "Networking", "Shell", "SSH", "Monitoring"],
  },
  {
    name: "Backend",
    color: "#34d399",
    skills: ["Node.js", "Express", "REST API", "WebSockets", "MongoDB", "SQL"],
  },
  {
    name: "Frontend",
    color: "#a78bfa",
    skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind"],
  },
  {
    name: "Learning",
    color: "#f472b6",
    skills: ["Kubernetes", "Observability", "System Design"],
  },
];

// Tech stack marquee — hover reveals details.
export type TechItem = {
  name: string;
  years: string;
  projects: number;
  description: string;
};

// Cloud and DevOps entries lead. Note Docker's `years` — it previously read
// "Learning" while Docker was also being presented as a core skill, which
// contradicted itself on the same page.
export const techStack: TechItem[] = [
  { name: "AWS", years: "2+ yrs", projects: 8, description: "EC2, S3, RDS, VPC and Route 53 — the infrastructure everything else runs on." },
  { name: "Terraform", years: "1+ yr", projects: 4, description: "Infrastructure as code — environments that rebuild identically." },
  { name: "Docker", years: "2+ yrs", projects: 6, description: "Containerized services that behave the same everywhere they run." },
  { name: "GitHub Actions", years: "2+ yrs", projects: 10, description: "Build, test and deploy pipelines that fire on every push." },
  { name: "Linux", years: "3+ yrs", projects: 12, description: "Server administration, hardening, routing and Nginx." },
  { name: "Nginx", years: "2+ yrs", projects: 7, description: "Reverse proxying, TLS termination and zero-downtime cutovers." },
  { name: "Node.js", years: "3+ yrs", projects: 14, description: "APIs, WebSocket services, and tooling on the server." },
  { name: "Express", years: "3+ yrs", projects: 12, description: "Lightweight REST APIs with middleware patterns." },
  { name: "MongoDB", years: "3+ yrs", projects: 10, description: "Flexible document modeling for fast-moving products." },
  { name: "Next.js", years: "2+ yrs", projects: 10, description: "App Router, SSR, and SEO-friendly products." },
  { name: "React", years: "3+ yrs", projects: 15, description: "My daily driver for building interactive UIs." },
  { name: "TypeScript", years: "2+ yrs", projects: 12, description: "Types everywhere — fewer bugs, better refactors." },
  { name: "Azure", years: "1+ yr", projects: 4, description: "Enterprise cloud deployments and App Service hosting." },
  { name: "Git", years: "3+ yrs", projects: 25, description: "Version control and collaborative workflows." },
  { name: "Kubernetes", years: "Learning", projects: 1, description: "Orchestration beyond single-host Docker — currently going deeper." },
];
