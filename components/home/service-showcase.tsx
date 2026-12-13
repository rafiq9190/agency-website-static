"use client";

import { ParticleSlot, useParticleSlot } from "@/components/particles/particle-field";
import { serviceShowcaseLabels } from "@/content/home";

/** Dark card where the particles morph through one icon per service. */
export function ServiceShowcase() {
  const [index] = useParticleSlot("services");
  const total = serviceShowcaseLabels.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      data-particle-dark=""
      className="box-border flex h-full min-h-[360px] flex-col gap-3.5 rounded-[22px] bg-brand-900 p-6"
    >
      <ParticleSlot id="services" className="h-[250px] w-full flex-1" />
      <div className="flex items-center justify-between gap-3">
        <span
          key={index}
          className="inline-flex animate-fade-in-up items-center gap-2 rounded-full bg-gold-400 px-3.5 py-2 text-sm font-bold text-brand-900"
        >
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-900" />
          {serviceShowcaseLabels[index % total]}
        </span>
        <span className="font-mono text-[13px] text-brand-200">
          {pad((index % total) + 1)} / {pad(total)}
        </span>
      </div>
    </div>
  );
}
