"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { solutions, type SolutionKind } from "@/content/business-solutions";
import { cn } from "@/lib/cn";

function SolutionVisual({ kind }: { kind: SolutionKind }) {
  if (kind === "launch") {
    return (
      <div className="flex flex-col gap-3 text-[13px]">
        <span className="font-mono text-[11px] text-brand-500 uppercase">New site, live</span>
        <div className="flex items-center justify-between rounded-xl border border-brand-900 bg-brand-900 px-4 py-3 text-white">
          <span className="font-semibold">yourbusiness.com</span>
          <span className="text-brand-200">Contact form ready</span>
        </div>
      </div>
    );
  }
  if (kind === "redesign") {
    return (
      <div className="flex items-center gap-3 text-[13px]">
        <div className="flex-1 rounded-xl border border-sand-300 bg-sand-100 px-4 py-6 text-center text-muted grayscale">Before</div>
        <span aria-hidden="true" className="text-brand-300">→</span>
        <div className="flex-1 rounded-xl border border-brand-900 bg-brand-900 px-4 py-6 text-center font-semibold text-white">After</div>
      </div>
    );
  }
  return (
    <div className="flex flex-wrap gap-2.5 text-[13px]">
      <span className="rounded-full border border-sand-300 bg-white px-3.5 py-2 font-semibold text-brand-900">↔ CRM</span>
      <span className="rounded-full border border-sand-300 bg-white px-3.5 py-2 font-semibold text-brand-900">↔ Payments</span>
      <span className="rounded-full border border-sand-300 bg-white px-3.5 py-2 font-semibold text-brand-900">↔ Email</span>
      <span className="rounded-full border border-sand-300 bg-white px-3.5 py-2 font-semibold text-brand-900">↔ Inventory</span>
    </div>
  );
}

export function SolutionsSection() {
  const [active, setActive] = useState(0);
  const items = solutions.items;
  const s = items[active];

  return (
    <Section id="solutions" containerClassName="flex flex-col gap-11">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionIntro intro={solutions.intro} className="flex-1" />
        <div role="tablist" aria-label="Solutions" className="flex gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-semibold transition-colors duration-200",
                i === active ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
              )}
            >
              <span className="font-mono text-[11px]">{item.n}</span>
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <Reveal className="grid gap-10 rounded-[26px] border border-sand-300 bg-white p-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[13px] text-brand-500">{s.n}</span>
            <Heading variant="h3" as="h3">
              {s.name}
            </Heading>
          </div>
          <div>
            <p className="m-0 mb-1.5 text-[13px] font-semibold text-brand-500 uppercase">Who it&rsquo;s for</p>
            <p className="m-0 text-[15px] text-muted">{s.who}</p>
          </div>
          <div>
            <p className="m-0 mb-1.5 text-[13px] font-semibold text-brand-500 uppercase">The outcome</p>
            <p className="m-0 text-[15px] text-muted">{s.outcome}</p>
          </div>
          <div>
            <p className="m-0 mb-2.5 text-[13px] font-semibold text-brand-500 uppercase">What&rsquo;s typically included</p>
            <BulletList items={s.items} />
          </div>
          <ButtonLink href="#start" variant="primary" arrow className="self-start">
            {s.cta}
          </ButtonLink>
        </div>
        <div role="img" aria-label={`${s.name} illustrative preview`} className="flex items-center justify-center rounded-[20px] bg-sand-100 p-8">
          <SolutionVisual kind={s.kind} />
        </div>
      </Reveal>

      <p className="m-0 text-[15px] text-muted">{solutions.pricingNote}</p>
    </Section>
  );
}
