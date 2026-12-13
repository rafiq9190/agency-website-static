"use client";

import { useState } from "react";
import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { capabilities } from "@/content/agency-partnerships";
import { cn } from "@/lib/cn";

export function CapabilitiesSection() {
  const [active, setActive] = useState(0);
  const items = capabilities.items;
  const c = items[active];

  return (
    <Section id="capabilities" tone="wash" containerClassName="flex flex-col gap-10">
      <SectionIntro intro={capabilities.intro} />

      <Reveal className="flex flex-col gap-6">
        <div role="tablist" aria-label="Technical capabilities" className="flex flex-wrap gap-2">
          {items.map((item, i) => (
            <button
              key={item.name}
              type="button"
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-4 py-2.5 text-[14px] font-semibold transition-colors duration-200",
                i === active ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white text-muted hover:border-brand-900 hover:text-brand-900",
              )}
            >
              <span className="font-mono text-[11px]">{item.n}</span>
              {item.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" aria-label={c.name} className="grid gap-8 rounded-[24px] border border-sand-300 bg-white p-7 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Heading variant="h4" as="h3">
              {c.name}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{c.intro}</p>
            <p className="m-0 mt-1.5 text-[13px] font-semibold text-brand-500 uppercase">Typical agency requests</p>
            <BulletList items={c.requests} />
          </div>
          <div className="overflow-hidden self-start rounded-[16px] border border-sand-200 bg-brand-900">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-2.5">
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="size-2.5 rounded-full bg-white/20" />
              <span className="ml-2 font-mono text-[11px] text-brand-200">{c.file}</span>
            </div>
            <pre className="m-0 overflow-x-auto p-4 font-mono text-[12px] leading-relaxed whitespace-pre-wrap text-brand-100">{c.code}</pre>
          </div>
        </div>
      </Reveal>

      <p className="m-0 text-[14px] text-muted">{capabilities.codeNote}</p>
    </Section>
  );
}
