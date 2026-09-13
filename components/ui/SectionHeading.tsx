"use client";

import Reveal from "@/components/animations/Reveal";
import SplitText from "@/components/animations/SplitText";
import { sectionIndex, type SectionId } from "@/lib/sections";
import { cn } from "@/lib/cn";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /**
   * Derives the numeral from lib/sections, so reordering the page cannot leave
   * the numbering behind. Prefer this over passing `index` by hand.
   */
  section?: SectionId;
  /** Literal numeral. Still used by /side-hustles, which has its own sequence. */
  index?: string;
  align?: "left" | "center";
  className?: string;
};

/**
 * The section contract. Twenty-eight call sites read from this one component,
 * so its restraint sets the page's.
 *
 * A hairline marks the start, a tracked label names the section, and the
 * statement carries the weight. The numeral used to render as an oversized
 * outlined figure competing with the title beside it; here it is metadata,
 * the same size as the eyebrow it sits next to.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  section,
  index,
  align = "left",
  className,
}: Props) {
  const numeral = index ?? (section ? sectionIndex(section) : undefined);
  const centered = align === "center";

  return (
    <header className={cn("border-t border-[var(--rule)] pt-8", className)}>
      <Reveal>
        <div className={cn("flex items-center gap-3", centered && "justify-center")}>
          {numeral && (
            <>
              <span className="index">{numeral}</span>
              <span className="h-px w-6 bg-[var(--rule-strong)]" aria-hidden />
            </>
          )}
          <span className="label">{eyebrow}</span>
        </div>
      </Reveal>

      <div
        className={cn(
          "mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16",
          centered && "items-center text-center"
        )}
      >
        <SplitText as="h2" className="display-2 measure-tight">
          {title}
        </SplitText>

        {description && (
          <Reveal delay={2}>
            <p className={cn("measure text-[var(--muted)] lg:max-w-sm", centered && "mx-auto")}>
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
