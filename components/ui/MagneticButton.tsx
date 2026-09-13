"use client";

import Magnetic from "@/components/animations/Magnetic";
import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  download?: boolean;
  target?: string;
  variant?: "primary" | "outline";
  type?: "button" | "submit";
  ariaLabel?: string;
};

/**
 * A `.btn` that leans toward the cursor.
 *
 * This used to own its own spring, its own gradient backgrounds, and a click
 * ripple. All three are gone: the spring is `Magnetic`, which every other
 * magnetic thing on the site already shares and which handles the touch and
 * reduced-motion bailouts in one place; the gradients were the last two uses of
 * --primary/--electric on the page; and the ripple animated `ripple-pop`, a
 * keyframe that has never existed in globals.css — so what actually rendered
 * was a flat white disc that sat on the button for 650ms and vanished.
 *
 * What replaces it is the `.btn` hover: the outlined variant fills from its
 * bottom edge and inverts, the solid one lifts and takes a single pass of
 * sheen. Same two variants, same call sites.
 */
export default function MagneticButton({
  children,
  className,
  href,
  onClick,
  download,
  target,
  variant = "primary",
  type = "button",
  ariaLabel,
}: Props) {
  const classes = cn(
    "btn",
    variant === "primary" ? "btn-solid" : "btn-outline",
    "hl-group",
    className
  );

  return (
    <Magnetic>
      {href ? (
        <a
          href={href}
          onClick={onClick}
          download={download}
          target={target}
          rel={target === "_blank" ? "noopener noreferrer" : undefined}
          aria-label={ariaLabel}
          className={classes}
        >
          {children}
        </a>
      ) : (
        <button onClick={onClick} type={type} aria-label={ariaLabel} className={classes}>
          {children}
        </button>
      )}
    </Magnetic>
  );
}
