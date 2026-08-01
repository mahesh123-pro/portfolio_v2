"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Ripple = { id: number; x: number; y: number };

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  target?: string;
  variant?: "primary" | "ghost" | "outline";
  type?: "button" | "submit";
  ripple?: boolean;
  ariaLabel?: string;
};

// Button that magnetically leans toward the cursor, with an optional click ripple.
export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  download,
  target,
  variant = "primary",
  type = "button",
  ripple = false,
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const onMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left - rect.width / 2) * 0.3);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const addRipple = (e: React.MouseEvent) => {
    if (!ripple) return;
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRipples((r) => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRipples((r) => r.filter((p) => p.id !== id)), 650);
  };

  const base =
    variant === "primary"
      ? "bg-gradient-to-r from-[var(--primary)] to-[var(--electric)] text-white glow-primary"
      : variant === "outline"
        ? "gradient-border glass text-foreground hover:shadow-[0_0_40px_-12px_var(--glow-primary)]"
        : "glass text-foreground hover:border-[var(--primary-soft)]";

  const inner = (
    <span
      onMouseDown={addRipple}
      className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3 text-sm font-medium transition-shadow ${base} ${className}`}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden
          className="pointer-events-none absolute h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30"
          style={{ left: r.x, top: r.y, animation: "ripple-pop 0.6s ease-out forwards" }}
        />
      ))}
    </span>
  );

  return (
    <div ref={ref} onMouseMove={onMouseMove} onMouseLeave={reset} className="inline-block">
      <motion.div style={{ x: sx, y: sy }}>
        {href ? (
          <a
            href={href}
            onClick={onClick}
            download={download}
            target={target}
            rel={target === "_blank" ? "noopener noreferrer" : undefined}
            aria-label={ariaLabel}
          >
            {inner}
          </a>
        ) : (
          <button onClick={onClick} type={type} aria-label={ariaLabel}>
            {inner}
          </button>
        )}
      </motion.div>
    </div>
  );
}
