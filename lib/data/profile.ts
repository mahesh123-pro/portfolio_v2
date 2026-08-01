// About-section content. Edit freely — plain strings only.

import { siteConfig } from "@/lib/config";
import { certifications } from "./experience";
import { projects } from "./projects";

export const professionalSummary = [
  "I break things on purpose in a test environment so they never break in production. I'm a cloud and DevOps engineer, AWS-certified (Solutions Architect – Associate and Cloud Practitioner), and I spend most of my time turning \"it works on my machine\" into infrastructure that scales, recovers, and deploys itself.",
  "My hands-on work is where the learning actually happened. On the ManaKrishi platform I built the real-time telemetry backend for drone-based crop spraying, streaming live flight data from the field to operator dashboards over WebSockets. I designed a secure, multi-AZ three-tier VPC on AWS using Terraform, separating web, app and database tiers behind an Application Load Balancer. I containerized services with Docker and automated builds and deployments through GitHub Actions, so shipping a change went from a manual chore to a single push.",
  "Along the way I've hardened Linux servers, written IAM policies that follow least-privilege, and provisioned EC2, S3, RDS, VPC and Route 53 across several projects. My background is Electronics and Communication Engineering, which is where I got comfortable with networks, hardware and systems thinking before I ever touched the cloud. Right now I'm going deeper on Kubernetes and observability.",
];

// Derived from siteConfig so the About grid can never drift from the rest of
// the site — this used to be six hand-maintained duplicates.
export const personalInfo = [
  { label: "Name", value: siteConfig.name },
  { label: "Role", value: siteConfig.role },
  { label: "Company", value: siteConfig.company },
  { label: "Location", value: siteConfig.workPreference },
  { label: "Focus", value: "Cloud · DevOps · Infrastructure" },
  { label: "Status", value: siteConfig.seekingStatus },
];

export const whatIDo = [
  {
    title: "Cloud Infrastructure",
    description:
      "Provisioning and running workloads on AWS — VPC, EC2, S3, RDS, and Route 53.",
    icon: "Cloud",
  },
  {
    title: "Infrastructure as Code",
    description:
      "Terraform modules that make an environment reproducible instead of hand-clicked.",
    icon: "FileCode",
  },
  {
    title: "CI/CD Automation",
    description:
      "GitHub Actions pipelines that build, test, and deploy on every push.",
    icon: "Rocket",
  },
  {
    title: "Containerization",
    description:
      "Docker images and compose stacks that behave the same everywhere they run.",
    icon: "Container",
  },
  {
    title: "Linux & Networking",
    description:
      "Server hardening, firewall rules, SSH policy, routing, and Nginx in front.",
    icon: "Terminal",
  },
  {
    title: "Security & IAM",
    description:
      "Least-privilege IAM policies, security groups, and isolated subnet design.",
    icon: "ShieldCheck",
  },
  {
    title: "Full Stack Development",
    description:
      "End-to-end web applications with Next.js, Node.js, and modern databases.",
    icon: "Layers",
  },
  {
    title: "Monitoring & Reliability",
    description:
      "Health checks, logs, and metrics — so a failure is noticed before a user reports it.",
    icon: "Gauge",
  },
];

export const philosophy = {
  quote:
    "I break things on purpose in a test environment so they never break in production.",
  author: siteConfig.name,
};

// Every counter below is DERIVED from real data in this repo — nothing is
// hand-typed. If a project or certification is added, these move on their own.
const uniqueTech = new Set(projects.flatMap((p) => p.tech));

export const achievements = [
  { label: "Projects Built", value: projects.length, suffix: "" },
  { label: "Live in Production", value: projects.filter((p) => p.live).length, suffix: "" },
  { label: "Technologies Used", value: uniqueTech.size, suffix: "" },
  { label: "Certifications", value: certifications.length, suffix: "" },
];

export const learningTopics = [
  {
    title: "Kubernetes",
    description:
      "Moving past single-host Docker — pods, services, deployments, and when orchestration is actually worth it.",
    tag: "DevOps",
  },
  {
    title: "Observability",
    description:
      "Metrics, logs, and traces that answer \"what broke and why\" instead of just \"something broke\".",
    tag: "SRE",
  },
  {
    title: "Cloud Architecture",
    description:
      "Designing resilient multi-service systems on AWS — VPC layouts, autoscaling, and cost optimization.",
    tag: "Cloud",
  },
  {
    title: "Terraform at Scale",
    description:
      "Remote state, workspaces, and reusable modules for infrastructure that more than one person can touch.",
    tag: "IaC",
  },
  {
    title: "Linux Internals",
    description:
      "systemd, networking, and process management — the layer everything else in the stack sits on.",
    tag: "Systems",
  },
  {
    title: "System Design",
    description:
      "Scalability fundamentals — caching, queues, sharding, and designing for failure.",
    tag: "Architecture",
  },
];

// `proofUrl` is deliberately left unset until real, linkable LinkedIn
// recommendations exist — a placeholder link is worse than no link.
export type Testimonial = {
  name: string;
  role: string;
  company?: string;
  text: string;
  proofUrl?: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Rahul S.",
    role: "Founder",
    company: "Freelance client",
    text: "Mahesh took our idea from a rough sketch to a polished product faster than we thought possible. His attention to detail on the UI is genuinely rare.",
  },
  {
    name: "Priya K.",
    role: "Project Manager",
    company: "GKLT Global Solutions",
    text: "Mahesh keeps the team unblocked and the architecture clean. Clients specifically ask for him on their projects.",
  },
  {
    name: "Arjun M.",
    role: "Developer Teammate",
    text: "Working with Mahesh levelled up my own engineering. His code reviews teach you something new every time.",
  },
  {
    name: "Sneha R.",
    role: "Startup Client",
    text: "He delivered our cloud migration ahead of schedule and cut our hosting costs. Communication was clear from day one.",
  },
];
