"use client";

import { Lightbulb, Hammer, Rocket, TrendingUp } from "lucide-react";
import type { HustleStatus } from "@/lib/data/hustles";

// Status pill for a hustle.
//
// The word is ALWAYS rendered, never colour alone (WCAG 1.4.1 — Use of Colour).
//
// Colours come from --status-* in globals.css rather than literals, because the
// dark-theme greens and cyans drop to ~1.8:1 against the near-white glass card
// in light mode. The tokens carry a darker light-theme counterpart.
const STYLES: Record<HustleStatus, { token: string; icon: typeof Rocket }> = {
  Idea: { token: "--status-idea", icon: Lightbulb },
  Building: { token: "--status-building", icon: Hammer },
  Live: { token: "--status-live", icon: Rocket },
  Scaling: { token: "--status-scaling", icon: TrendingUp },
};

export default function StatusBadge({
  status,
  className = "",
}: {
  status: HustleStatus;
  className?: string;
}) {
  const { token, icon: Icon } = STYLES[status];
  const color = `var(${token})`;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${className}`}
      style={{
        color,
        borderColor: `color-mix(in srgb, ${color} 30%, transparent)`,
        background: `color-mix(in srgb, ${color} 10%, transparent)`,
      }}
    >
      {status === "Live" ? (
        // .dot-live, not the legacy .pulse-dot: same 6px dot, but it actually
        // pulses. The !h-1.5 !w-1.5 that used to be here were fighting a
        // specificity war the design system no longer starts — component
        // classes live in @layer components, so a utility wins on its own.
        <span className="dot-live" style={{ background: color }} aria-hidden />
      ) : (
        <Icon size={11} aria-hidden />
      )}
      {status}
    </span>
  );
}
