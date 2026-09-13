import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import InlineScript from "@/components/providers/InlineScript";
import CommandPalette from "@/components/ui/CommandPalette";
import BackToTop from "@/components/ui/BackToTop";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { siteConfig } from "@/lib/config";
import { certifications } from "@/lib/data/experience";

// One typeface for the whole site. Hierarchy comes from weight, size, tracking
// and leading — not from a second display face. Space Grotesk used to carry the
// headings; its geometric quirk fought the restraint everything else aims for,
// and dropping it removes a font download.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Hoisted so the page title, OG title, and Twitter title cannot drift apart —
// this string was previously duplicated three times. Keep it under ~60 chars;
// Google truncates past that.
const TITLE = `${siteConfig.name} — ${siteConfig.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: TITLE,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // <meta name="keywords"> carries no ranking weight — kept accurate rather
  // than exhaustive. The title, H1, and structured data below do the work.
  keywords: [
    siteConfig.name,
    "Cloud Engineer",
    "DevOps Engineer",
    "AWS",
    "Terraform",
    "Docker",
    "CI/CD",
    "Linux",
    "Hyderabad",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: TITLE,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: "/images/hero-portrait.png", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: siteConfig.description,
    images: ["/images/hero-portrait.png"],
  },
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: siteConfig.role,
  worksFor: { "@type": "Organization", name: siteConfig.company },
  url: siteConfig.url,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.locality,
    addressRegion: siteConfig.region,
    addressCountry: siteConfig.countryCode,
  },
  // Only skills that actually appear in lib/data/skills.ts and toolbox.ts.
  knowsAbout: [
    "Amazon Web Services",
    "DevOps",
    "Terraform",
    "Docker",
    "CI/CD",
    "GitHub Actions",
    "Linux",
    "Infrastructure as Code",
    "Node.js",
    "Next.js",
  ],
  // Structured data is machine-readable and gets crawled and archived, so only
  // credentials that are actually held belong here.
  hasCredential: certifications
    .filter((c) => c.status !== "in-progress")
    .map((c) => ({
      "@type": "EducationalOccupationalCredential",
      name: c.title,
      credentialCategory: "certificate",
      recognizedBy: { "@type": "Organization", name: c.issuer },
      ...(c.verifyUrl ? { url: c.verifyUrl } : {}),
    })),
  // NOTE: `alumniOf` is deliberately omitted. education.college is still the
  // placeholder "Engineering College, India" — emitting that into structured
  // data would make a placeholder permanent and public. Add it once the real
  // institution name is in lib/data/experience.ts.
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin, siteConfig.socials.twitter],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // data-theme is rendered server-side so the attribute is never missing: a
    // first-time visitor would otherwise get no attribute at all and every
    // [data-theme] rule would be inert. Light is the default ground.
    // suppressHydrationWarning because the script below legitimately rewrites
    // this attribute before React hydrates — without it React logs a mismatch
    // error on every load.
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} antialiased`}
    >
      {/* In <head> so it runs before any body content is parsed — the theme is
          settled before the browser has anything to paint with the wrong one.
          Precedence: explicit choice, then the OS, then light. The second
          statement does the same job for the preloader — the splash is once per
          tab, and a repeat visit has to know that before it paints, or the
          overlay flashes up and is torn straight back down. */}
      <head>
        <InlineScript
          html={`try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t;}catch(e){}try{if(sessionStorage.getItem("bm:splash"))document.documentElement.dataset.preload="done";}catch(e){}`}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LenisProvider>
          <ScrollProgress />
          {children}
          <CommandPalette />
          <BackToTop />
        </LenisProvider>
      </body>
    </html>
  );
}
