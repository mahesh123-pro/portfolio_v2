"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check, Download, IdCard } from "lucide-react";
import { siteConfig } from "@/lib/config";

const CARD_W = 1000;
const CARD_H = 580;

/* Only locally-installed fonts resolve once the SVG is rasterized (an SVG
   loaded as an image can't fetch webfonts), so the card deliberately avoids
   the site's Google fonts — otherwise the download would look nothing like
   the preview. */
const FONT = '"Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif';

/* Source-relative crops of /images/hero-portrait.png, measured from its alpha
   bounding box. The card crop keeps the figure centred and lets it bleed off
   the bottom-right; the avatar crop is the square head-and-shoulders used for
   the vCard photo. */
const CARD_CROP = { x: 0.161, y: 0.014, w: 0.523, h: 0.986 };
const AVATAR_CROP = { x: 0.203, y: 0.02, w: 0.44, h: 0.66 };

// Portrait placement — bleeds past the right and bottom edges, then clipped.
const P = { x: 630, y: 90, w: 390, h: 490 };

/* Chip widths are estimated from character count; each label is centred in its
   pill, so a small miss shifts the row rather than clipping any text. */
const chips = ["AWS", "Terraform", "Docker", "Kubernetes", "Linux"].reduce<
  { label: string; x: number; w: number }[]
>((acc, label) => {
  const w = Math.round(label.length * 6.9 + 26);
  const prev = acc[acc.length - 1];
  acc.push({ label, x: prev ? prev.x + prev.w + 9 : 56, w });
  return acc;
}, []);

const initials = siteConfig.name
  .split(" ")
  .filter(Boolean)
  .slice(0, 2)
  .map((w) => w[0]?.toUpperCase())
  .join("");

const stripScheme = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "");
const displayUrl = stripScheme(siteConfig.url);
const githubHandle = stripScheme(siteConfig.socials.github);
const linkedinHandle = stripScheme(siteConfig.socials.linkedin).replace(/^linkedin\.com\//, "");

type IconKey = "mail" | "phone" | "pin" | "globe" | "linkedin";

const ICONS: Record<IconKey, string[]> = {
  mail: [
    "M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5z",
    "m3.6 7.2 8.4 6 8.4-6",
  ],
  phone: [
    "M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11 11 0 0 0 .56 3.5 1 1 0 0 1-.25 1z",
  ],
  pin: ["M12 21c4.2-4.4 7-7.6 7-11a7 7 0 1 0-14 0c0 3.4 2.8 6.6 7 11z", "M12 10.2a2.3 2.3 0 1 1 0-.02"],
  globe: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18", "M3.2 12h17.6", "M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18"],
  linkedin: [
    "M16 8.6a5.4 5.4 0 0 1 5.4 5.4V21h-3.6v-7a1.8 1.8 0 1 0-3.6 0v7h-3.6v-12h3.6v1.5A5.3 5.3 0 0 1 16 8.6",
    "M2.8 9h3.6v12H2.8z",
    "M4.6 3.4a2 2 0 1 1 0 4 2 2 0 0 1 0-4",
  ],
};

type Field = { icon: IconKey; label: string; value: string };

// Built as a list so a phone number, once set in config, simply pushes the
// least-critical row out instead of overflowing the card.
const allFields: Field[] = [
  { icon: "mail", label: "Email", value: siteConfig.email },
  ...(siteConfig.phone ? [{ icon: "phone" as const, label: "Phone", value: siteConfig.phone }] : []),
  { icon: "pin", label: "Location", value: siteConfig.location },
  { icon: "globe", label: "Website", value: displayUrl },
  { icon: "linkedin", label: "LinkedIn", value: linkedinHandle },
];
const fields = allFields.slice(0, 4);

type Assets = { portrait: string | null; avatar: string | null; logo: string | null };

type Crop = { x: number; y: number; w: number; h: number };

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

/* Draws a cropped copy into an offscreen canvas and returns a data URI. The
   card has to carry its pixels inline: a rasterized SVG won't resolve /images
   paths, so every bitmap on it is embedded up front. */
function extract(
  img: HTMLImageElement,
  crop: Crop,
  outW: number,
  outH: number,
  opts: { keyBlack?: boolean; webp?: boolean } = {}
): string | null {
  const canvas = document.createElement("canvas");
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.drawImage(
    img,
    crop.x * img.naturalWidth,
    crop.y * img.naturalHeight,
    crop.w * img.naturalWidth,
    crop.h * img.naturalHeight,
    0,
    0,
    outW,
    outH
  );

  // The logo ships as a white mark on an opaque black square. Luminance keyed
  // into the alpha channel turns it into a clean transparent glyph.
  if (opts.keyBlack) {
    const frame = ctx.getImageData(0, 0, outW, outH);
    const px = frame.data;
    for (let i = 0; i < px.length; i += 4) {
      const alpha = Math.max(px[i], px[i + 1], px[i + 2]);
      px[i] = 255;
      px[i + 1] = 255;
      px[i + 2] = 255;
      px[i + 3] = alpha;
    }
    ctx.putImageData(frame, 0, 0);
  }

  if (opts.webp) {
    const webp = canvas.toDataURL("image/webp", 0.88);
    // Browsers without WebP encoding silently hand back a PNG instead.
    if (webp.startsWith("data:image/webp")) return webp;
  }
  return canvas.toDataURL("image/png");
}

/* RFC 6350 wants payload lines folded at 75 octets — phone contact apps are
   forgiving, but the embedded photo makes one line thousands of chars long. */
function fold(line: string) {
  if (line.length <= 74) return line;
  const parts = [line.slice(0, 74)];
  for (let i = 74; i < line.length; i += 73) parts.push(` ${line.slice(i, i + 73)}`);
  return parts.join("\r\n");
}

function buildVCard(avatar: string | null) {
  const [first, ...rest] = siteConfig.name.split(" ");
  const last = rest.join(" ");
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${last};${first};;;`,
    `FN:${siteConfig.name}`,
    `TITLE:${siteConfig.role}`,
    `ORG:${siteConfig.company}`,
    `EMAIL;TYPE=INTERNET,WORK:${siteConfig.email}`,
    ...(siteConfig.phone ? [`TEL;TYPE=CELL:${siteConfig.phone}`] : []),
    `ADR;TYPE=WORK:;;;${siteConfig.locality};${siteConfig.region};;India`,
    `URL:${siteConfig.url}`,
    `X-SOCIALPROFILE;TYPE=linkedin:${siteConfig.socials.linkedin}`,
    `X-SOCIALPROFILE;TYPE=github:${siteConfig.socials.github}`,
    `NOTE:${siteConfig.roleLong} — ${siteConfig.seekingStatus}`,
  ];
  if (avatar?.startsWith("data:image/png")) {
    lines.push(fold(`PHOTO;ENCODING=b;TYPE=PNG:${avatar.split(",")[1]}`));
  }
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Some browsers cancel an in-flight download if the object URL is revoked in
  // the same tick as the click, so let the save start first.
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/* ── icon helper ─────────────────────────────────────────────────────────── */
function GlyphTile({ x, y, icon }: { x: number; y: number; icon: IconKey }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width="36"
        height="36"
        rx="12"
        fill="rgba(255,255,255,0.06)"
        stroke="rgba(255,255,255,0.11)"
      />
      <g
        transform={`translate(${x + 10.5}, ${y + 10.5}) scale(0.625)`}
        fill="none"
        stroke="#22d3ee"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ICONS[icon].map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </g>
  );
}

/* ── the card itself ─────────────────────────────────────────────────────── */
function CardArt({
  svgRef,
  assets,
}: {
  svgRef: React.RefObject<SVGSVGElement | null>;
  assets: Assets;
}) {
  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${CARD_W} ${CARD_H}`}
      width="100%"
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      fontFamily={FONT}
      role="img"
      aria-label={`${siteConfig.name} — ${siteConfig.role}. Digital visiting card.`}
    >
      <defs>
        <linearGradient id="vc-base" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0a1122" />
          <stop offset="55%" stopColor="#070d1c" />
          <stop offset="100%" stopColor="#0d1630" />
        </linearGradient>
        <linearGradient id="vc-rail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="vc-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#3b82f6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
        </linearGradient>
        <linearGradient id="vc-name" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="70%" stopColor="#e6ecff" />
          <stop offset="100%" stopColor="#a5f3fc" />
        </linearGradient>
        <linearGradient id="vc-mark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="vc-rule" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="55%" stopColor="#22d3ee" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="vc-streak" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.045" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        {/* Dissolves the straight left edge of the cropped portrait so the
            cut-out reads as lit-from-the-side rather than pasted on. */}
        <linearGradient id="vc-fade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000000" />
          <stop offset="16%" stopColor="#ffffff" />
        </linearGradient>
        <mask id="vc-portrait-mask">
          <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="url(#vc-fade)" />
        </mask>
        <radialGradient id="vc-violet" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vc-cyan" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </radialGradient>
        <clipPath id="vc-frame">
          <rect x="0" y="0" width={CARD_W} height={CARD_H} rx="30" />
        </clipPath>
      </defs>

      <g clipPath="url(#vc-frame)">
        <rect width={CARD_W} height={CARD_H} fill="url(#vc-base)" />

        {/* atmosphere */}
        <circle cx="830" cy="210" r="330" fill="url(#vc-violet)" />
        <circle cx="90" cy="560" r="300" fill="url(#vc-cyan)" />

        {/* engineering grid */}
        <g stroke="rgba(255,255,255,0.035)" strokeWidth="1">
          {Array.from({ length: 19 }, (_, i) => (
            <line key={`v${i}`} x1={(i + 1) * 50} y1="0" x2={(i + 1) * 50} y2={CARD_H} />
          ))}
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={(i + 1) * 50} x2={CARD_W} y2={(i + 1) * 50} />
          ))}
        </g>

        {/* orbit rings behind the portrait */}
        <g fill="none" stroke="#22d3ee" strokeOpacity="0.12">
          <circle cx="828" cy="255" r="150" />
          <circle cx="828" cy="255" r="212" strokeOpacity="0.08" />
          <circle cx="828" cy="255" r="278" strokeOpacity="0.05" />
        </g>
        <circle cx="828" cy="105" r="4" fill="#22d3ee" fillOpacity="0.7" />
        <circle cx="616" cy="255" r="3" fill="#a78bfa" fillOpacity="0.7" />

        {/* light sweep */}
        <path d={`M-160 ${CARD_H} L320 0 L470 0 L-10 ${CARD_H} Z`} fill="url(#vc-streak)" />

        {/* portrait cut-out */}
        {assets.portrait ? (
          <image
            href={assets.portrait}
            xlinkHref={assets.portrait}
            x={P.x}
            y={P.y}
            width={P.w}
            height={P.h}
            preserveAspectRatio="xMidYMin meet"
            mask="url(#vc-portrait-mask)"
          />
        ) : (
          <g>
            <circle cx="828" cy="255" r="96" fill="url(#vc-mark)" fillOpacity="0.25" stroke="url(#vc-edge)" />
            <text x="828" y="272" fontSize="52" fontWeight="700" fill="#e2e8f0" textAnchor="middle">
              {initials}
            </text>
          </g>
        )}

        {/* left signature rail */}
        <rect x="0" y="0" width="7" height={CARD_H} fill="url(#vc-rail)" />
      </g>

      <rect
        x="1.5"
        y="1.5"
        width={CARD_W - 3}
        height={CARD_H - 3}
        rx="28.5"
        fill="none"
        stroke="url(#vc-edge)"
        strokeWidth="2"
      />

      {/* brand mark */}
      <rect x="56" y="44" width="46" height="46" rx="14" fill="url(#vc-mark)" />
      {assets.logo ? (
        <image href={assets.logo} xlinkHref={assets.logo} x="56" y="44" width="46" height="46" />
      ) : (
        <text x="79" y="75" fontSize="19" fontWeight="700" fill="#ffffff" textAnchor="middle">
          {initials}
        </text>
      )}
      <text x="116" y="74" fontSize="14" fontWeight="700" letterSpacing="3.4" fill="#e2e8f0">
        MAHESH
        <tspan fill="#22d3ee">.TECH</tspan>
      </text>

      {/* availability */}
      <g transform="translate(774, 40)">
        <rect width="170" height="34" rx="17" fill="rgba(255,255,255,0.07)" stroke="rgba(34,211,238,0.35)" />
        <circle cx="19" cy="17" r="4.5" fill="#34d399" />
        <text x="33" y="22" fontSize="12" fontWeight="600" fill="#cbd5e1">
          {siteConfig.seekingShort}
        </text>
      </g>

      {/* identity */}
      <text x="56" y="168" fontSize="46" fontWeight="700" letterSpacing="-0.6" fill="url(#vc-name)">
        {siteConfig.name}
      </text>
      <text x="56" y="200" fontSize="20" fontWeight="600" letterSpacing="0.2" fill="#22d3ee">
        {siteConfig.role}
      </text>
      <text x="56" y="226" fontSize="13" fill="#94a3b8">
        {siteConfig.company}
      </text>

      <rect x="56" y="251" width="330" height="2" rx="1" fill="url(#vc-rule)" />

      {/* stack */}
      {chips.map((chip) => (
        <g key={chip.label}>
          <rect
            x={chip.x}
            y={272}
            width={chip.w}
            height="28"
            rx="14"
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.12)"
          />
          <text
            x={chip.x + chip.w / 2}
            y={291}
            fontSize="11.5"
            fontWeight="600"
            letterSpacing="0.4"
            fill="#cbd5e1"
            textAnchor="middle"
          >
            {chip.label}
          </text>
        </g>
      ))}

      {/* contact grid */}
      {fields.map((field, i) => {
        const x = 56 + (i % 2) * 282;
        const y = 336 + Math.floor(i / 2) * 74;
        return (
          <g key={field.label}>
            <GlyphTile x={x} y={y} icon={field.icon} />
            <text x={x + 48} y={y + 14} fontSize="10.5" letterSpacing="1.6" fill="#94a3b8">
              {field.label.toUpperCase()}
            </text>
            <text x={x + 48} y={y + 32} fontSize="15.5" fontWeight="600" fill="#f1f5f9">
              {field.value}
            </text>
          </g>
        );
      })}

      <rect x="56" y="506" width="504" height="1" fill="rgba(255,255,255,0.12)" />
      <text x="56" y="538" fontSize="12.5" fill="#94a3b8">
        {githubHandle}
      </text>
      <text x="560" y="538" fontSize="10.5" fontWeight="700" letterSpacing="1.6" fill="#a78bfa" textAnchor="end">
        AWS CERTIFIED · SAA + CCP
      </text>
    </svg>
  );
}

/* ── section ─────────────────────────────────────────────────────────────── */
export default function VisitingCard() {
  const svgRef = useRef<SVGSVGElement>(null);
  const [assets, setAssets] = useState<Assets>({ portrait: null, avatar: null, logo: null });
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState<"png" | "vcf" | null>(null);

  const reduceMotion = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), { stiffness: 160, damping: 20 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), { stiffness: 160, damping: 20 });
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(460px circle at ${glareX} ${glareY}, rgba(255,255,255,0.14), transparent 62%)`;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [portraitImg, logoImg] = await Promise.allSettled([
        loadImage("/images/hero-portrait.png"),
        loadImage("/images/logo-mk.png"),
      ]);
      if (cancelled) return;
      setAssets({
        portrait:
          portraitImg.status === "fulfilled"
            ? extract(portraitImg.value, CARD_CROP, 700, 880, { webp: true })
            : null,
        avatar:
          portraitImg.status === "fulfilled"
            ? extract(portraitImg.value, AVATAR_CROP, 260, 260)
            : null,
        logo: logoImg.status === "fulfilled" ? extract(logoImg.value, { x: 0, y: 0, w: 1, h: 1 }, 138, 138, { keyBlack: true }) : null,
      });
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const flash = (kind: "png" | "vcf") => {
    setSaved(kind);
    setTimeout(() => setSaved(null), 2400);
  };

  const downloadPng = useCallback(async () => {
    const svg = svgRef.current;
    if (!svg || busy) return;
    setBusy(true);
    try {
      const markup = new XMLSerializer().serializeToString(svg);
      const svgUrl = URL.createObjectURL(
        new Blob([`<?xml version="1.0" encoding="UTF-8"?>${markup}`], {
          type: "image/svg+xml;charset=utf-8",
        })
      );
      const frame = new Image();
      await new Promise<void>((resolve, reject) => {
        frame.onload = () => resolve();
        frame.onerror = () => reject(new Error("Could not rasterize the card"));
        frame.src = svgUrl;
      });

      const scale = 2;
      const canvas = document.createElement("canvas");
      canvas.width = CARD_W * scale;
      canvas.height = CARD_H * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("Canvas unsupported");
      ctx.scale(scale, scale);
      ctx.drawImage(frame, 0, 0, CARD_W, CARD_H);
      URL.revokeObjectURL(svgUrl);

      await new Promise<void>((resolve) =>
        canvas.toBlob((blob) => {
          if (blob) saveBlob(blob, `${siteConfig.name.replace(/\s+/g, "-")}-Visiting-Card.png`);
          resolve();
        }, "image/png")
      );
      flash("png");
    } finally {
      setBusy(false);
    }
  }, [busy]);

  const downloadVCard = useCallback(() => {
    const vcf = buildVCard(assets.avatar);
    saveBlob(new Blob([vcf], { type: "text/vcard;charset=utf-8" }), `${siteConfig.name.replace(/\s+/g, "-")}.vcf`);
    flash("vcf");
  }, [assets.avatar]);

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width);
    py.set((e.clientY - box.top) / box.height);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="py-6"
    >
      <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="label">Digital Visiting Card</p>
          <h3 className="font-display mt-2 text-xl font-semibold">Take my details with you</h3>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Save the card as an image, or drop the contact straight into your phone.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={downloadPng}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--electric)] px-5 py-2.5 text-sm font-semibold text-white transition-shadow hover:shadow-[0_0_28px_-4px_var(--glow-primary)] disabled:opacity-60"
          >
            {saved === "png" ? <Check size={16} /> : <Download size={16} />}
            {saved === "png" ? "Saved" : busy ? "Preparing…" : "Download Card"}
          </button>
          <button
            onClick={downloadVCard}
            className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 hover:text-[var(--cyan)] hover:shadow-[0_0_24px_-8px_var(--glow-cyan)]"
          >
            {saved === "vcf" ? <Check size={16} /> : <IdCard size={16} />}
            {saved === "vcf" ? "Contact saved" : "Save Contact"}
          </button>
        </div>
      </div>

      {/* Tilt lives on a wrapper so the exported SVG stays perfectly flat. */}
      <div style={{ perspective: 1400 }}>
        <motion.div
          onPointerMove={track}
          onPointerLeave={reset}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative overflow-hidden rounded-[30px] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)]"
        >
          <CardArt svgRef={svgRef} assets={assets} />
          <motion.div
            aria-hidden
            style={{ backgroundImage: glare }}
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100 sm:opacity-100"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
