"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { platforms } from "@/content/headless-cms";
import { cn } from "@/lib/cn";

export function PlatformsSection() {
  const [active, setActive] = useState(0);
  const platform = platforms.items[active];

  return (
    <Section id="platforms" tone="wash" containerClassName="flex flex-col gap-10">
      <SectionIntro intro={platforms.intro} />

      <Reveal className="flex flex-col gap-5">
        <div role="group" aria-label="Headless CMS platforms" className="flex flex-wrap gap-2">
          {platforms.items.map((p, i) => (
            <button
              key={p.name}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "flex flex-col gap-1 rounded-2xl border px-4 py-2.5 text-left transition-colors duration-200",
                i === active ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white text-brand-900 hover:border-brand-900",
              )}
            >
              <span className="font-display text-[14px] font-bold">{p.name}</span>
              <span className={cn("font-mono text-[10px]", i === active ? "text-brand-200" : "text-muted")}>{p.kind}</span>
            </button>
          ))}
        </div>

        <div aria-live="polite" className="flex flex-col gap-5 rounded-[22px] border border-sand-300 bg-white p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="m-0 font-display text-xl font-bold text-brand-900">{platform.name}</h3>
            <span className="font-mono text-[11px] text-muted">{platform.kind}</span>
          </div>
          <p className="m-0 text-[15px] leading-relaxed text-muted">{platform.what}</p>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Best for</span>
              <p className="m-0 text-[14px] leading-relaxed text-brand-900">{platform.best}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Editing experience</span>
              <p className="m-0 text-[14px] leading-relaxed text-brand-900">{platform.edit}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Hosting</span>
              <p className="m-0 text-[14px] leading-relaxed text-brand-900">{platform.host}</p>
            </div>
            <div className="flex flex-col gap-1.5 sm:col-span-2 sm:border-t sm:border-sand-100 sm:pt-4">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Trade-offs</span>
              <p className="m-0 text-[14px] leading-relaxed text-brand-900">{platform.trade}</p>
            </div>
          </div>
        </div>
      </Reveal>

      <p className="m-0 text-[14px] text-muted">{platforms.disclaimer}</p>
    </Section>
  );
}
