"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { models, type ModelKind } from "@/content/agency-partnerships";
import { cn } from "@/lib/cn";

function ModelDiagram({ kind }: { kind: ModelKind }) {
  if (kind === "whitelabel") {
    return (
      <div className="flex flex-col items-center gap-3 text-center text-[13px]">
        <span className="rounded-full border border-sand-300 bg-white px-4 py-2 font-semibold text-brand-900">Your client</span>
        <span aria-hidden="true" className="h-8 w-px bg-sand-300" />
        <span className="rounded-full border border-brand-900 bg-brand-900 px-4 py-2 font-semibold text-white">Your agency</span>
        <span aria-hidden="true" className="h-8 w-px border-l-2 border-dashed border-brand-400" />
        <span className="rounded-full border border-sand-300 bg-white px-4 py-2 font-semibold text-brand-900">RivoraTech</span>
        <span className="mt-2 rounded-full bg-sand-100 px-3.5 py-1.5 font-mono text-[11px] text-muted">✕ No direct contact with your client</span>
      </div>
    );
  }

  if (kind === "overflow") {
    return (
      <div className="flex flex-col items-center gap-3 text-center text-[13px]">
        <span className="rounded-full border border-sand-300 bg-white px-4 py-2 font-semibold text-brand-900">Your client</span>
        <span aria-hidden="true" className="h-8 w-px bg-sand-300" />
        <div className="flex flex-col items-center gap-2.5 rounded-[18px] border border-brand-300 bg-brand-100 p-5">
          <span className="font-mono text-[11px] text-brand-500 uppercase">Your delivery team</span>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-900">Your PM</span>
            <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-brand-900">Your devs</span>
            <span className="rounded-full bg-gold-400 px-3 py-1.5 text-[12px] font-semibold text-brand-900">+ RivoraTech devs</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 text-center text-[13px]">
      <span className="rounded-full border border-brand-900 bg-brand-900 px-4 py-2 font-semibold text-white">Your agency&apos;s project</span>
      <div className="flex flex-wrap justify-center gap-2 px-4">
        {["Design", "Content", "Front-end", "Headless CMS", "Integrations", "SEO"].map((m) => (
          <span key={m} className={cn("rounded-full px-3 py-1.5 text-[12px] font-semibold", m === "Headless CMS" || m === "Integrations" ? "bg-gold-400 text-brand-900" : "border border-sand-300 bg-white text-brand-900")}>
            {m}
          </span>
        ))}
      </div>
      <span aria-hidden="true" className="h-8 w-px border-l-2 border-dashed border-brand-400" />
      <span className="rounded-full border border-sand-300 bg-white px-4 py-2 font-semibold text-brand-900">RivoraTech specialist</span>
    </div>
  );
}

export function ModelsSection() {
  const [active, setActive] = useState(0);
  const items = models.items;
  const m = items[active];

  return (
    <Section id="models" containerClassName="flex flex-col gap-11">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionIntro intro={models.intro} className="flex-1" />
        <div role="tablist" aria-label="Partnership models" className="flex gap-2">
          {items.map((item, i) => (
            <button
              key={item.short}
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
              {item.short}
            </button>
          ))}
        </div>
      </div>

      <Reveal className="grid gap-10 rounded-[26px] border border-sand-300 bg-white p-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[13px] text-brand-500">{m.n}</span>
            <Heading variant="h3" as="h3">
              {m.name}
            </Heading>
          </div>
          <p className="m-0 text-[17px] leading-relaxed text-muted">{m.how}</p>
          <div>
            <p className="m-0 mb-1.5 text-[13px] font-semibold text-brand-500 uppercase">Best for</p>
            <p className="m-0 text-[15px] text-muted">{m.best}</p>
          </div>
          <div>
            <p className="m-0 mb-2.5 text-[13px] font-semibold text-brand-500 uppercase">What you get</p>
            <BulletList items={m.get} />
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-4">
            <ButtonLink href="#partner" variant="primary" arrow>
              Discuss {m.short}
            </ButtonLink>
            <span className="font-mono text-[12px] text-muted">Engagement: {m.engage}</span>
          </div>
        </div>
        <div role="img" aria-label={m.diagLabel} className="flex items-center justify-center rounded-[20px] bg-sand-100 p-8">
          <ModelDiagram kind={m.kind} />
        </div>
      </Reveal>
    </Section>
  );
}
