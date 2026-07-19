// Skill categories rendered as animated orbit rings in the Skills section.

export type SkillCategory = {
  name: string;
  color: string; // ring accent color
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    color: "#a78bfa",
    skills: ["React", "Next.js", "JavaScript", "TypeScript", "Tailwind"],
  },
  {
    name: "Backend",
    color: "#3b82f6",
    skills: ["Node.js", "Express", "REST API", "Authentication"],
  },
  {
    name: "Databases",
    color: "#22d3ee",
    skills: ["MongoDB", "Firebase", "SQL"],
  },
  {
    name: "Cloud",
    color: "#f59e0b",
    skills: ["AWS", "Azure", "Vercel", "GitHub Actions"],
  },
  {
    name: "Tools",
    color: "#34d399",
    skills: ["Git", "GitHub", "VS Code", "Figma", "Canva", "Postman", "Render"],
  },
  {
    name: "Learning",
    color: "#f472b6",
    skills: ["Docker", "Kubernetes", "AI APIs", "System Design"],
  },
];

// Tech stack marquee — hover reveals details.
export type TechItem = {
  name: string;
  years: string;
  projects: number;
  description: string;
};

export const techStack: TechItem[] = [
  { name: "React", years: "3+ yrs", projects: 15, description: "My daily driver for building interactive UIs." },
  { name: "Next.js", years: "2+ yrs", projects: 10, description: "App Router, SSR, and SEO-friendly products." },
  { name: "TypeScript", years: "2+ yrs", projects: 12, description: "Types everywhere — fewer bugs, better refactors." },
  { name: "Node.js", years: "3+ yrs", projects: 14, description: "APIs, services, and tooling on the server." },
  { name: "Express", years: "3+ yrs", projects: 12, description: "Lightweight REST APIs with middleware patterns." },
  { name: "MongoDB", years: "3+ yrs", projects: 10, description: "Flexible document modeling for fast-moving products." },
  { name: "Tailwind", years: "2+ yrs", projects: 12, description: "Design systems at the speed of thought." },
  { name: "AWS", years: "2+ yrs", projects: 8, description: "EC2, S3, Lambda — cloud infrastructure that scales." },
  { name: "Azure", years: "1+ yr", projects: 4, description: "Enterprise cloud deployments and services." },
  { name: "Firebase", years: "2+ yrs", projects: 6, description: "Auth, Firestore, and realtime features fast." },
  { name: "Git", years: "3+ yrs", projects: 25, description: "Version control and collaborative workflows." },
  { name: "Figma", years: "2+ yrs", projects: 10, description: "From wireframe to polished design handoff." },
  { name: "Docker", years: "Learning", projects: 3, description: "Containerizing services for consistent deploys." },
  { name: "GSAP", years: "1+ yr", projects: 5, description: "Scroll-driven animation and timelines." },
  { name: "Three.js", years: "1+ yr", projects: 3, description: "3D scenes and WebGL experiences like this site." },
];
