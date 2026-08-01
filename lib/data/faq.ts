// Questions a recruiter or hiring manager actually asks. Plain strings — edit freely.

export type FAQItem = { q: string; a: string };

export const faqs: FAQItem[] = [
  {
    q: "What roles are you looking for?",
    a: "Cloud Engineer, DevOps Engineer, Cloud Infrastructure, and Site Reliability roles — internships or entry-level. That's where the certifications and the hands-on work line up most directly.",
  },
  {
    q: "Where are you based, and are you open to remote?",
    a: "Hyderabad, India — and yes, open to remote across India. I've worked with distributed clients before, so written updates and async handovers are already habit rather than an adjustment.",
  },
  {
    q: "Do you have hands-on AWS experience, or just the certifications?",
    a: "Both. The certifications came after the building, not instead of it. I've provisioned VPCs, EC2, S3, RDS, and Route 53 across real projects, written least-privilege IAM policies, and put a multi-AZ three-tier architecture behind an Application Load Balancer using Terraform.",
  },
  {
    q: "What does your DevOps toolchain look like?",
    a: "Terraform for infrastructure, Docker for packaging, GitHub Actions for build-test-deploy, and Linux underneath — server hardening, firewall and SSH policy, routing, and Nginx as a reverse proxy.",
  },
  {
    q: "What are you learning right now?",
    a: "Kubernetes and observability. I'm comfortable with single-host Docker and want both the orchestration layer and the metrics/logs/traces story to be solid before I call either one a core skill.",
  },
  {
    q: "Why does an electronics degree lead to cloud engineering?",
    a: "Electronics and Communication Engineering is where I got comfortable with networks, hardware, and systems thinking. Subnetting, routing, and failure modes were familiar long before I opened an AWS console — the cloud mostly moved them somewhere I could provision with code.",
  },
  {
    q: "Can I see your code?",
    a: "Yes — the GitHub link is in the nav and the footer, and each project links its source where the repository is public. A few client repositories are private, and those are marked as private rather than linked to nothing.",
  },
  {
    q: "Do you still take freelance projects?",
    a: "Occasionally, alongside my current role — mostly full-stack builds and cloud setup. A permanent Cloud or DevOps position is the priority, but if you have a short, scoped piece of work it's worth asking.",
  },
];
