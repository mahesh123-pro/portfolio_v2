// Experience timeline + education + certifications.

export type TimelineItem = {
  period: string;
  title: string;
  org: string;
  description: string;
  points: string[];
  image?: string;
};

export const experience: TimelineItem[] = [
  {
    period: "2024 — Present",
    title: "Tech Lead",
    org: "GKLT Global Solutions Pvt Ltd",
    description:
      "Leading development across client projects — owning architecture, delivery, and team growth.",
    points: [
      "Lead a development team building full stack web applications for clients",
      "Own system architecture decisions and code review standards",
      "Manage deployments and cloud infrastructure on AWS and Azure",
      "Handle client communication from requirements to delivery",
      "Mentor junior developers and run internal knowledge sessions",
    ],
    image: "/images/timeline-now.jpg",
  },
  {
    period: "2023 — 2024",
    title: "Full Stack Developer & Freelancer",
    org: "Independent / GKLT",
    description:
      "Built and shipped production applications end-to-end while growing a freelance practice.",
    points: [
      "Developed marketplace and operations platforms (Prolance, VisaEnsure)",
      "Delivered freelance projects: web apps, landing pages, and integrations",
      "Set up CI/CD pipelines and automated deployments",
      "Explored cloud certifications and infrastructure patterns",
    ],
    image: "/images/timeline-2025.jpg",
  },
  {
    period: "2022 — 2023",
    title: "Cloud & Linux Deep Dive",
    org: "Self-directed + Certifications",
    description:
      "Focused year of cloud fundamentals — Linux administration, networking, and AWS services.",
    points: [
      "Earned cloud and networking certifications",
      "Deployed first production workloads to AWS",
      "Learned Linux server administration and Nginx",
    ],
    image: "/images/timeline-2024.jpg",
  },
  {
    period: "2019 — 2023",
    title: "B.Tech, Computer Science",
    org: "Engineering College, India",
    description:
      "Foundation years — data structures, databases, networks, and the first real projects.",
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
};

export const certifications: Certification[] = [
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    year: "2024",
    image: "/images/cert-aws.webp",
    accent: "#f59e0b",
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
  degree: "B.Tech in Computer Science & Engineering",
  college: "Engineering College, India",
  period: "2019 — 2023",
  coursework: [
    "Data Structures & Algorithms",
    "Database Management Systems",
    "Computer Networks",
    "Operating Systems",
    "Software Engineering",
    "Machine Learning Basics",
  ],
  highlights: [
    "Hackathon winner — applied IoT + web engineering",
    "Tech speaker at college events and workshops",
    "Led student developer community sessions",
  ],
};
