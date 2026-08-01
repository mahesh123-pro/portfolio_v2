// Capability statements + how I work. Plain strings only.
//
// `tag` is the primary tool for each capability. It replaced a `timeline`
// field ("3–10 weeks") that rendered as a rate card — wrong signal for a
// recruiter reading this as a skills summary rather than a quote.

export const services = [
  {
    title: "Cloud Infrastructure",
    icon: "Cloud",
    description:
      "Designing and running workloads on AWS — multi-AZ VPCs with isolated web, app and database tiers, load balancing, and DNS that fails over instead of falling over.",
    deliverables: [
      "VPC, subnet & routing design",
      "EC2, S3, RDS provisioning",
      "Load balancing & health checks",
      "Least-privilege IAM policies",
    ],
    tag: "AWS",
    accent: "#3b82f6",
  },
  {
    title: "Infrastructure as Code",
    icon: "FileCode",
    description:
      "Environments defined in Terraform rather than assembled by hand in a console — so they can be reviewed in a pull request, torn down, and rebuilt identically.",
    deliverables: [
      "Reusable Terraform modules",
      "Version-controlled environments",
      "Reproducible rebuilds",
      "Documented variables & outputs",
    ],
    tag: "Terraform",
    accent: "#7c3aed",
  },
  {
    title: "CI/CD & Containers",
    icon: "Rocket",
    description:
      "Docker images that behave the same on a laptop and in production, wired into GitHub Actions pipelines that build, test and deploy on every push.",
    deliverables: [
      "Dockerized services",
      "GitHub Actions pipelines",
      "Automated build & test gates",
      "Repeatable, rollback-safe deploys",
    ],
    tag: "GitHub Actions",
    accent: "#22d3ee",
  },
  {
    title: "Full-Stack Development",
    icon: "Layers",
    description:
      "The application layer that runs on top — Next.js and Node.js services with REST APIs, authentication, and data models designed for the queries they actually serve.",
    deliverables: [
      "Next.js / React frontends",
      "Node.js & Express APIs",
      "MongoDB & PostgreSQL schemas",
      "Auth and access control",
    ],
    tag: "Next.js",
    accent: "#a78bfa",
  },
];

// How I work — an engineering practice, not a sales funnel.
export const processSteps = [
  {
    step: "01",
    title: "Plan & design",
    description:
      "Requirements become an architecture before anything is provisioned — network boundaries, security groups, and failure modes decided on paper first.",
    icon: "ClipboardList",
  },
  {
    step: "02",
    title: "Provision as code",
    description:
      "Infrastructure goes in as Terraform, not console clicks. It gets reviewed like application code and can be rebuilt from scratch at any time.",
    icon: "Code2",
  },
  {
    step: "03",
    title: "Automate delivery",
    description:
      "Services are containerized and shipped through a pipeline. Build, test and deploy run on every push, so releasing stops being an event.",
    icon: "Rocket",
  },
  {
    step: "04",
    title: "Observe & iterate",
    description:
      "Health checks, logs and metrics go in from day one — so a failure surfaces on a dashboard rather than in a user's message, and rollback is one step.",
    icon: "Activity",
  },
];
