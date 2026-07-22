import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import CustomCursor from "@/components/ui/CustomCursor";
import CommandPalette from "@/components/ui/CommandPalette";
import BackToTop from "@/components/ui/BackToTop";
import ScrollProgress from "@/components/ui/ScrollProgress";
import { siteConfig } from "@/lib/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Tech Lead & Full Stack Developer`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "Mahesh Kumar",
    "Tech Lead",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Cloud",
    "AWS",
    "Portfolio",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    type: "website",
    url: siteConfig.url,
    title: `${siteConfig.name} — Tech Lead & Full Stack Developer`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [{ url: "/images/hero-portrait.png", width: 1200, height: 800 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Tech Lead & Full Stack Developer`,
    description: siteConfig.description,
    images: ["/images/hero-portrait.png"],
  },
  alternates: { canonical: "/" },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: siteConfig.name,
  jobTitle: "Tech Lead",
  worksFor: { "@type": "Organization", name: siteConfig.company },
  url: siteConfig.url,
  email: siteConfig.email,
  address: { "@type": "PostalAddress", addressCountry: "IN" },
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin, siteConfig.socials.twitter],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
      <body>
        {/* Restore saved theme before paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t;}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <LenisProvider>
          <ScrollProgress />
          {children}
          <CustomCursor />
          <CommandPalette />
          <BackToTop />
        </LenisProvider>
      </body>
    </html>
  );
}
