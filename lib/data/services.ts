// Client-facing service offerings and engagement process. Plain strings only.

export const services = [
  {
    title: "Web & SaaS Products",
    icon: "Layers",
    description:
      "Full-stack web apps and SaaS platforms built with React, Next.js, and Node.js — from first wireframe to a live product your users log into every day.",
    deliverables: [
      "Responsive, animated frontend",
      "Secure REST API & auth",
      "Database design & migrations",
      "Deployment + handover docs",
    ],
    timeline: "3–10 weeks",
    accent: "#7c3aed",
  },
  {
    title: "Cloud & DevOps",
    icon: "Cloud",
    description:
      "Move off fragile hosting and onto infrastructure that scales. AWS/Azure architecture, CI/CD pipelines, and cost tuning that usually pays for itself.",
    deliverables: [
      "Cloud architecture plan",
      "CI/CD with GitHub Actions",
      "Dockerized environments",
      "Monitoring & cost review",
    ],
    timeline: "2–5 weeks",
    accent: "#3b82f6",
  },
  {
    title: "AI-Powered Features",
    icon: "Brain",
    description:
      "Add genuinely useful AI to your product — assistants, document understanding, smart search — wired into your real data, not a demo.",
    deliverables: [
      "Use-case & feasibility review",
      "LLM integration & prompts",
      "Retrieval over your data",
      "Cost & safety guardrails",
    ],
    timeline: "2–6 weeks",
    accent: "#22d3ee",
  },
  {
    title: "UI/UX Engineering",
    icon: "Palette",
    description:
      "Interfaces that make people trust your product on first sight. Design systems, motion, accessibility, and Lighthouse-grade performance.",
    deliverables: [
      "Design system & components",
      "Motion & micro-interactions",
      "Accessibility pass (WCAG)",
      "Performance optimisation",
    ],
    timeline: "2–6 weeks",
    accent: "#a78bfa",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery call",
    description:
      "A free 30-minute conversation about your goals, users, and constraints. You leave with an honest read on scope — even if I'm not the right fit.",
    icon: "MessageSquare",
  },
  {
    step: "02",
    title: "Proposal & plan",
    description:
      "A written scope with milestones, timeline, and a fixed quote. No vague estimates, no surprise invoices halfway through.",
    icon: "ClipboardList",
  },
  {
    step: "03",
    title: "Build in sprints",
    description:
      "You get a working preview link from week one, plus a weekly update. Feedback goes in early, when changes are still cheap.",
    icon: "Code2",
  },
  {
    step: "04",
    title: "Launch & support",
    description:
      "Deployment, documentation, and a walkthrough so your team owns it. Then 30 days of post-launch support included.",
    icon: "Rocket",
  },
];

// Short trust signals shown under the hero.
export const trustPoints = [
  { value: "5+", label: "Years building" },
  { value: "25+", label: "Products shipped" },
  { value: "12+", label: "Happy clients" },
  { value: "100%", label: "On-time delivery" },
];
