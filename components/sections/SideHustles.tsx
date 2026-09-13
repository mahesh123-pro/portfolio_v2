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

  const tallies = [
    { value: hustles.length, label: "Active hustles" },
    { value: shipping, label: "Shipping today" },
    { value: derived.liveBuilds, label: "Live in production" },
  ];

  return (
    <section id="side-hustles" className="section">
      <div className="shell">
        <SectionHeading
          section="side-hustles"
          eyebrow="Building Beyond My 9-5"
          title="The products I build on the side"
          description="Solving real problems and building multiple income streams through technology — products, client work, and tools."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEASER.map((hustle, i) => (
            <HustleCard key={hustle.id} hustle={hustle} index={i} compact />
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-8 border-t border-[var(--rule)] pt-10 sm:flex-row sm:items-center sm:justify-between">
          <dl className="flex gap-10">
            {tallies.map((t) => (
              <div key={t.label}>
                <dd className="display-3 text-2xl tabular-nums">
                  <Counter value={t.value} />
                </dd>
                <dt className="label mt-1.5">{t.label}</dt>
              </div>
            ))}
          </dl>

          <MagneticButton href="/side-hustles" variant="outline">
            See all side hustles <ArrowUpRight size={16} className="hl-arrow-ne" aria-hidden />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
