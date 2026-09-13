"use client";

import { motion } from "framer-motion";

type Props = {
  /** 0–100. */
  value: number;
  label?: string;
  /** Right-hand caption; falls back to the percentage. */
  meta?: string;
  /** Fill colour. Defaults to the page's foreground rather than a hue. */
  accent?: string;
  className?: string;
};

// In-view animated progress meter.
//
// The bar is `aria-hidden` and the semantics live on the wrapper, so a screen
// reader announces one progressbar with a real value rather than a stray div.
export default function ProgressBar({
  value,
  label,
  meta,
  accent = "var(--foreground)",
  className = "",
}: Props) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={className}>
      {(label || meta) && (
        <div className="mb-2 flex items-baseline justify-between gap-3">
          {label && <span className="label">{label}</span>}
          <span className="text-xs tabular-nums text-[var(--muted)]">{meta ?? `${clamped}%`}</span>
        </div>
      )}

      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label ?? "Progress"}
        className="h-1 w-full overflow-hidden rounded-full bg-[var(--rule)]"
      >
        <motion.span
          aria-hidden
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: clamped / 100 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: "left",
            background: accent,
          }}
          className="block h-full w-full rounded-full"
        />
      </div>
    </div>
  );
}
