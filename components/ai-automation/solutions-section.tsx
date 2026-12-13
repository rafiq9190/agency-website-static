"use client";

import { useState } from "react";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { solutions } from "@/content/ai-automation";
import { cn } from "@/lib/cn";

export function SolutionsSection() {
  const [active, setActive] = useState(0);
  const items = solutions.items;
  const item = items[active];

  return (
    <Section id="solutions" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={solutions.intro} />

      <Reveal className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <div role="tablist" aria-label="AI & automation solutions" className="flex flex-col gap-2.5">
          {items.map((s, i) => (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "flex flex-col gap-1.5 rounded-[18px] border p-5 text-left transition-colors duration-200",
                i === active ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white text-brand-900 hover:border-brand-900",
              )}
            >
              <span className="flex items-center gap-2 font-mono text-[11px]">
                {String(i + 1).padStart(2, "0")}
                <span className="font-display text-base font-bold">{s.name}</span>
              </span>
              <span className={cn("text-[14px] leading-snug", i === active ? "text-brand-200" : "text-muted")}>{s.line}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-5 rounded-[22px] border border-sand-300 bg-white p-7">
          <span className="self-start rounded-full border border-sand-300 px-3 py-1 font-mono text-[11px] text-muted uppercase">
            Illustrative
          </span>
          <Heading variant="h5" as="h3">
            {item.name}
          </Heading>
          <p className="m-0 text-[15px] leading-relaxed text-muted">{item.what}</p>
          <dl className="m-0 grid grid-cols-[130px_1fr] gap-x-3.5 gap-y-3 text-[15px]">
            <dt className="text-muted">Good for</dt>
            <dd className="m-0 text-brand-900">{item.for}</dd>
            <dt className="text-muted">Example</dt>
            <dd className="m-0 text-brand-900">{item.ex}</dd>
            <dt className="text-muted">Simpler option first?</dt>
            <dd className="m-0 text-brand-900">{item.simple}</dd>
          </dl>
        </div>
      </Reveal>
    </Section>
  );
}
