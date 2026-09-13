"use client";

import { ArrowUpRight, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { testimonials } from "@/lib/data/profile";

// Duplicated once so the marquee loops seamlessly at -50%.
const track = [...testimonials, ...testimonials];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/**
 * An edge-to-edge rail that scrolls itself, and stops the moment the pointer
 * enters it.
 *
 * The rail had been frozen: the track carried `animate-marquee`, and the only
 * rule matching that class was a legacy shim setting `animation: none`. So the
 * duplicated list rendered as one very wide row with the second half sitting
 * off-screen, unreachable. The animation is real now (`.marquee` in
 * globals.css) and pauses under `.marquee-hold` — a quote you have stopped to
 * read should not slide out from under you.
 *
 * The five gold stars are gone. They were rendered for every testimonial from a
 * hard-coded `Array.from({length: 5})` with no rating anywhere in the data —
 * five stars nobody gave, on every card.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="section overflow-hidden">
      <div className="shell">
        <SectionHeading
          section="testimonials"
          eyebrow="Testimonials"
          title="What clients say"
          description="The part of the work that doesn't show up in a screenshot."
        />
      </div>

      <Reveal
        delay={1}
        className="marquee-hold relative mt-14 [mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,#000_6%,#000_94%,transparent)]"
      >
        {/* The spacing is a right margin on each item, NOT `gap`. With a gap of
            g, the track's full width is 2m·w + (2m−1)·g while one copy plus its
            gap is m·(w+g) — so translating -50% lands half a gap off the seam
            and the loop visibly hitches once a cycle. A margin is inside each
            item's own advance, so the two halves are exactly equal.

            The second copy exists only to fill the gap the first leaves behind;
            aria-hidden keeps a screen reader from reading every quote twice. */}
        <ul className="marquee flex w-max">
          {track.map((t, i) => (
            <li
              key={`${t.name}-${i}`}
              aria-hidden={i >= testimonials.length}
              className="mr-6 w-[340px] shrink-0 sm:w-[420px]"
            >
              <figure className="surface hl-group hl-lift flex h-full flex-col p-8">
                <Quote className="text-[var(--rule-strong)]" size={22} aria-hidden />

                <blockquote className="mt-5 flex-1 text-sm leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </blockquote>

                <figcaption className="mt-7 flex items-center gap-3 border-t border-[var(--rule)] pt-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--rule)] text-[11px] font-semibold">
                    {initials(t.name)}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{t.name}</span>
                    <span className="mt-0.5 block truncate text-xs text-[var(--muted)]">
                      {t.role}
                      {t.company && ` · ${t.company}`}
                    </span>
                    {t.proofUrl && (
                      <a
                        href={t.proofUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium"
                      >
                        View on LinkedIn
                        <ArrowUpRight size={11} aria-hidden />
                      </a>
                    )}
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
