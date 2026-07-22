// Central site configuration — edit these values to update the whole site.

export const siteConfig = {
  name: "Mahesh Kumar",
  role: "Tech Lead | Full Stack Developer | Cloud Enthusiast | AI Explorer",
  company: "GKLT Global Solutions Pvt Ltd",
  location: "India",
  email: "hrvisaensure@gmail.com",
  url: "https://maheshkumar.dev", // update after deploying
  description:
    "I build scalable web applications, cloud-powered solutions, AI-driven experiences, and modern digital products that solve real-world problems.",

  // Create a free form at https://formspree.io, then paste its ID here
  // (e.g. "xqkrgdpo"). While empty, the contact form falls back to mailto.
  formspreeId: "",

  githubUsername: "mahesh123-pro",
  resumePath: "/resume.pdf",

  socials: {
    github: "https://github.com/mahesh123-pro",
    linkedin: "https://www.linkedin.com/in/mahesh-kumar",
    twitter: "https://x.com/mahesh_kumar",
    email: "mailto:hrvisaensure@gmail.com",
  },
} as const;

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;
