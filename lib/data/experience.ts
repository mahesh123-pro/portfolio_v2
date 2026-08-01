// Experience timeline + education + certifications.

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  points: string[];
  image?: string;
  location?: string;
  // Without this, a degree and a self-study year render identically to jobs —
  // a scanning reader counts four roles where there are two.
  type?: "work" | "education" | "self-study" | "internship";
  tech?: string[];
};

export const experience: TimelineItem[] = [
  {
    period: "2024 — Present",
    title: "Tech Lead",
    org: "GKLT Global Solutions Pvt Ltd",
    location: "Hyderabad, India",
    type: "work",
    description:
      "Owning cloud infrastructure and delivery across client projects — most substantially the ManaKrishi drone-agritech platform.",
    points: [
      "Built the real-time telemetry backend linking drone transponders to operator dashboards over WebSockets on AWS EC2, streaming live flight data from the field during spray operations",
      "Designed and deployed a secure multi-tier VPC — isolated subnets, security groups, and least-privilege IAM — to protect farmer records and IoT data streams",
      "Automated build and deployment with GitHub Actions, removing manual release steps and shortening the cycle from change to production",
      "Own architecture decisions and code review standards across the team",
      "Coordinate delivery across mobile, backend, and cloud, bridging hardware concepts with cloud operations",
    ],
    tech: ["AWS", "EC2", "VPC", "IAM", "WebSockets", "Node.js", "GitHub Actions"],
    image: "/images/timeline-now.jpg",
  },
  {
    period: "2023 — 2024",
    title: "Cloud & Full Stack Developer",
    org: "Independent / GKLT",
    location: "Remote",
    type: "work",
    description:
      "Shipped production applications end-to-end and moved client workloads onto infrastructure that could be rebuilt on demand.",
    points: [
      "Deployed high-availability three-tier AWS architectures — web, app, and multi-AZ database behind an Application Load Balancer",
      "Provisioned client infrastructure with Terraform as reusable, version-controlled modules instead of console clicks",
      "Containerized full-stack services with Docker and standardized deployments across environments via GitHub Actions",
      "Hardened Linux instances — firewall rules, SSH key policy, routing, and security groups — to reduce exposed attack surface",
      "Built marketplace and operations platforms end-to-end (Prolance, VisaEnsure)",
    ],
    tech: ["Terraform", "Docker", "AWS", "Linux", "Nginx", "Next.js", "MongoDB"],
    image: "/images/timeline-2025.jpg",
  },
  {
    period: "2022 — 2023",
    title: "Cloud & Linux Deep Dive",
    org: "Self-directed study",
    type: "self-study",
    description:
      "A focused year on the fundamentals underneath the cloud — Linux administration, networking, and core AWS services.",
    points: [
      "Earned cloud and networking certifications (AWS, Azure, GCP, CCNA, Juniper)",
      "Deployed first production workloads to AWS",
      "Learned Linux server administration, routing, and Nginx as a reverse proxy",
    ],
    tech: ["Linux", "Nginx", "AWS", "Networking"],
    image: "/images/timeline-2024.jpg",
  },
  {
    period: "2019 — 2023",
    title: "B.Tech, Electronics & Communication Engineering",
    org: "Engineering College, India",
    type: "education",
    description:
      "Where networks, hardware, and systems thinking became familiar — long before any of it moved to a cloud console.",
    points: [
      "Led college tech events and hackathon teams",
      "Built IoT and web projects including a drone-assisted agri prototype",
      "Won hackathon recognition for applied engineering",
    ],
    image: "/images/timeline-2023.jpg",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  image?: string;
  accent: string;
  // `verifyUrl` should point at the issuer's own verification page (Credly for
  // AWS). Leave it unset rather than linking somewhere unverifiable.
  credentialId?: string;
  verifyUrl?: string;
  status?: "earned" | "in-progress" | "expired";
  expires?: string;
};

// Ordered by weight — the Solutions Architect credential leads.
export const certifications: Certification[] = [
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    // TODO(confirm): year is unverified. Also add `credentialId` and the
    // Credly `verifyUrl` — a recruiter can then confirm this in one click,
    // which is the whole point of leading with it.
    year: "2025",
    image: "/images/cert-aws.webp",
    accent: "#f59e0b",
    status: "earned",
    expires: "2028",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    image: "/images/cert-aws.webp",
    accent: "#f59e0b",
    status: "earned",
    expires: "2027",
  },
  {
    title: "Microsoft Azure Fundamentals (AZ-900)",
    issuer: "Microsoft",
    year: "2024",
    image: "/images/cert-azure.webp",
    accent: "#3b82f6",
  },
  {
    title: "Google Cloud Digital Leader",
    issuer: "Google Cloud",
    year: "2023",
    image: "/images/cert-gcp.webp",
    accent: "#34d399",
  },
  {
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
    year: "2023",
    image: "/images/cert-ccna.webp",
    accent: "#22d3ee",
  },
  {
    title: "Juniper Networks Certified Associate",
    issuer: "Juniper Networks",
    year: "2023",
    image: "/images/cert-juniper.webp",
    accent: "#a78bfa",
  },
  {
    title: "Full Stack Web Development",
    issuer: "Professional Certification",
    year: "2022",
    image: "/images/cert-fullstack.webp",
    accent: "#f472b6",
  },
];

export const education = {
  degree: "B.Tech in Electronics & Communication Engineering",
  // TODO(confirm): "Engineering College, India" is a placeholder. It is
  // deliberately NOT emitted into JSON-LD `alumniOf` in app/layout.tsx until
  // the real institution name replaces it.
  college: "Engineering College, India",
  period: "2019 — 2023",
  // TODO(confirm): these are standard ECE core subjects, swapped in when the
  // degree was corrected from CS. Replace with the actual syllabus — the
  // previous list (DSA, DBMS, OS, Software Engineering, ML) was CS coursework
  // and could not stay under an ECE degree.
  coursework: [
    "Signals & Systems",
    "Digital Electronics",
    "Communication Systems",
    "Microprocessors & Microcontrollers",
    "Computer Networks",
    "Embedded Systems",
  ],
  highlights: [
    "Hackathon winner — applied IoT + web engineering",
    "Tech speaker at college events and workshops",
    "Led student developer community sessions",
  ],
};
