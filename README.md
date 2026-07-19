# Mahesh Kumar — Interactive 3D Portfolio

A premium, dark-futuristic portfolio built with **Next.js**, **TypeScript**, **Tailwind CSS**, **Three.js / React Three Fiber**, **GSAP**, **Framer Motion**, and **Lenis**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing content

All content lives in typed data files — no component edits needed:

| What | Where |
| --- | --- |
| Name, role, email, socials, GitHub username | `lib/config.ts` |
| About text, What I Do, achievements, testimonials | `lib/data/profile.ts` |
| Skill orbits & tech-stack marquee | `lib/data/skills.ts` |
| Projects + case-study pages | `lib/data/projects.ts` |
| Experience timeline, certifications, education | `lib/data/experience.ts` |
| Images | `public/images/` |
| Resume | replace `public/resume.pdf` |

## Contact form

Create a free form at [formspree.io](https://formspree.io), then paste its ID
into `formspreeId` in `lib/config.ts`. Until then the form opens the visitor's
email app instead.

## Features

- WebGL hero (particles, floating tech, dynamic lights, mouse parallax)
- Smooth scrolling (Lenis) + scroll-triggered animations (GSAP/Framer Motion)
- Command palette — press **Ctrl/⌘ + K** (chords: `g p` → projects, `t` → theme)
- Live GitHub stats + contribution graph
- Project case-study pages at `/projects/[slug]`
- Custom cursor, magnetic buttons, preloader, back-to-top
- Full SEO: metadata, Open Graph, JSON-LD, sitemap, robots

## Deploy

Push to GitHub and import into [Vercel](https://vercel.com) — zero config.
After deploying, update `url` in `lib/config.ts` to the live domain.
