// Central site configuration — edit these values to update the whole site.

export const siteConfig = {
  name: "Bakki Mahesh",

  // `role` is the SHORT form. It feeds <title>, JSON-LD jobTitle, and the
  // footer tagline, so it has to stay inside Google's ~60-char title budget.
  role: "Cloud & DevOps Engineer",
  // `roleLong` is the pipe-separated form — hero only, where there's room.
  roleLong: "AWS Certified (SAA + CCP) · Terraform · Docker · CI/CD · Linux",

  company: "GKLT Global Solutions Pvt Ltd",
  // Label for the badge under the About portrait — whatever is currently true.
  // Deliberately the positioning role, not the literal job title: the Experience
  // timeline still carries "Tech Lead" for this same 2024—Present entry.
  currentRoleLabel: "Cloud & DevOps Engineer @ GKLT",

  // Location is split because JSON-LD wants separate atoms, while the UI wants
  // a single display string. Keep them in sync.
  location: "Hyderabad, India",
  locality: "Hyderabad",
  region: "Telangana",
  countryCode: "IN",
  workPreference: "Hyderabad · Remote (India)",

  email: "kolim5263@gmail.com",
  url: "https://maheshkumar.tech",
  description:
    "AWS-certified Cloud & DevOps engineer building automated, resilient infrastructure with Terraform, Docker, CI/CD and Linux.",

  // Create a free form at https://formspree.io, then paste its ID here
  // (e.g. "xqkrgdpo"). While empty, the contact form falls back to mailto.
  formspreeId: "",

  githubUsername: "mahesh123-pro",
  resumePath: "/resume.pdf",

  // Contact-card details (shown in the footer). Leave phone empty to hide it.
  phone: "", // e.g. "+91 90000 00000"
  timezone: "IST · GMT+5:30",
  // Worded so FAQ.tsx can render it verbatim — previously those two strings
  // had drifted apart and contradicted each other on the same page.
  responseTime: "Usually replies within a day",

  // The single hiring-status string. Every "open to work" surface reads this.
  seekingStatus: "Open to Cloud/DevOps internships & entry-level roles",
  // Tight variant for the hero portrait chip, where there's no room.
  seekingShort: "Open to work",
  targetRoles: [
    "Cloud Engineer",
    "DevOps Engineer",
    "Site Reliability Engineer",
  ],

  // Animated rotating roles under the hero intro.
  roles: [
    "Cloud Engineer",
    "DevOps Engineer",
    "Site Reliability Engineer",
    "Infrastructure Engineer",
    "Full Stack Developer",
  ],

  socials: {
    github: "https://github.com/mahesh123-pro",
    linkedin: "https://www.linkedin.com/in/mahesh-kumar",
    twitter: "https://x.com/mahesh_kumar",
    instagram: "https://www.instagram.com/mahesh.kumar", // placeholder — update handle
    email: "mailto:kolim5263@gmail.com",
  },
} as const;

// Order mirrors the section order in app/page.tsx. Nav that disagrees with
// scroll order makes the scroll-spy look like it is jumping around.
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  // Short label on purpose: the desktop list is a single flex row, and
  // "Side Hustles" pushes it past the available track.
  { label: "Hustles", href: "#side-hustles" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Certifications", href: "#certifications" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;
