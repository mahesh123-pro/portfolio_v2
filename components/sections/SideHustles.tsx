"use client";

import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import Counter from "@/components/ui/Counter";
import HustleCard from "@/components/hustles/HustleCard";
import { derived, hustles } from "@/lib/data/hustles";

// Homepage teaser. The full 12-section experience lives at /side-hustles —
// inlining it here would roughly double the homepage's length and payload.
const TEASER = hustles.filter((h) => h.featured).slice(0, 3);

export default function SideHustles() {
  const shipping = hustles.filter((h) => h.status === "Live" || h.status === "Scaling").length;

  return (
    <section id="side-hustles" className="section-pad relative overflow-hidden">
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Building Beyond My 9-5"
          index="02"
          title="The products I build on the side"
          description="Solving real problems and building multiple income streams through technology — products, client work, and tools."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEASER.map((hustle, i) => (
            <HustleCard key={hustle.id} hustle={hustle} index={i} compact />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-6 border-t border-[var(--rule)] pt-10 sm:flex-row sm:justify-between">
          <dl className="flex gap-8">
            <div>
              <dd className="display text-2xl tabular-nums">
                <Counter value={hustles.length} />
              </dd>
              <dt className="mt-1 text-xs text-[var(--muted)]">Active hustles</dt>
            </div>
            <div>
              <dd className="display text-2xl tabular-nums">
                <Counter value={shipping} />
              </dd>
              <dt className="mt-1 text-xs text-[var(--muted)]">Shipping today</dt>
            </div>
            <div>
              <dd className="display text-2xl tabular-nums">
                <Counter value={derived.liveBuilds} />
              </dd>
              <dt className="mt-1 text-xs text-[var(--muted)]">Live in production</dt>
            </div>
          </dl>

          <MagneticButton href="/side-hustles" variant="outline">
            See all side hustles <ArrowUpRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
