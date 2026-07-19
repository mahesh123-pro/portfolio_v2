"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  target?: string;
  variant?: "primary" | "ghost";
  type?: "button" | "submit";
};

// Button that magnetically leans toward the cursor.
export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  download,
  target,
  variant = "primary",
  type = "button",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 18 });
  const sy = useSpring(y, { stiffness: 200, damping: 18 });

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

  const base =
    variant === "primary"
      ? "bg-gradient-to-r from-[var(--primary)] to-[var(--electric)] text-white glow-primary"
      : "glass text-foreground hover:border-[var(--primary-soft)]";

  const inner = (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-shadow ${base} ${className}`}
    >
      {children}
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
          >
            {inner}
          </a>
        ) : (
          <button onClick={onClick} type={type}>
            {inner}
          </button>
        )}
      </motion.div>
    </div>
  );
}
