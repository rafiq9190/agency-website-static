"use client";

import { useState } from "react";
import { CheckItem } from "@/components/ui/lists";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { engineering } from "@/content/seo";
import { cn } from "@/lib/cn";

export function EngineeringSection() {
  const [tab, setTab] = useState<0 | 1>(0);
  const lines = tab === 0 ? engineering.code.schema : engineering.code.redirects;

  return (
    <Section id="engineering" tone="dark" containerClassName="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
      <Reveal className="flex flex-col gap-5">
        <Eyebrow tone="dark">{engineering.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{engineering.intro.title}</Heading>
        <p className="m-0 text-[17px] leading-relaxed text-brand-200">{engineering.intro.description}</p>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px] text-brand-100">
          {engineering.items.map((item) => (
            <CheckItem key={item.title} tone="dark">
              <b className="font-semibold">{item.title}</b> <span className="text-brand-200">{item.text}</span>
            </CheckItem>
          ))}
        </ul>
        <p className="m-0 text-[15px] text-brand-300">
          {engineering.agencyNote} <a href="/services" className="text-brand-200 underline">Agency Partnerships</a>
        </p>
      </Reveal>

      <Reveal delay={120} role="img" aria-label="Code examples: structured data and a redirect map" className="overflow-hidden rounded-2xl border border-white/10 bg-brand-950">
        <div className="flex items-center gap-2 border-b border-white/10 bg-brand-900 px-4 py-3">
          <span className="size-[7px] rounded-full bg-white/20" />
          <span className="size-[7px] rounded-full bg-white/20" />
          <span className="size-[7px] rounded-full bg-white/20" />
          {engineering.code.tabs.map((name, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={tab === i}
              onClick={() => setTab(i as 0 | 1)}
              className={cn(
                "ml-2 rounded-full px-3 py-1 font-mono text-[11px] transition-colors duration-200",
                tab === i ? "bg-white/15 text-white" : "text-brand-300",
              )}
            >
              {name}
            </button>
          ))}
        </div>
        <pre className="m-0 overflow-x-auto p-5 font-mono text-[12.5px] leading-relaxed text-brand-200">
          {lines.join("\n")}
        </pre>
        <span className="block px-5 pb-5 font-mono text-[11px] text-brand-300">{engineering.code.tag}</span>
      </Reveal>
    </Section>
  );
}
