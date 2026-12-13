"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { journey } from "@/content/ecommerce";
import { cn } from "@/lib/cn";

export function JourneySection() {
  const [active, setActive] = useState(0);
  const steps = journey.steps;
  const step = steps[active];
  const count = steps.length;

  return (
    <Section id="journey" containerClassName="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionIntro intro={journey.intro} className="flex-[1_1_auto]" />
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous step"
            onClick={() => setActive((i) => (i - 1 + count) % count)}
            className="flex size-11 items-center justify-center rounded-full border border-sand-300 text-brand-900 hover:border-brand-900"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next step"
            onClick={() => setActive((i) => (i + 1) % count)}
            className="flex size-11 items-center justify-center rounded-full border border-sand-300 text-brand-900 hover:border-brand-900"
          >
            →
          </button>
        </div>
      </div>

      <Reveal className="flex flex-col gap-6">
        <div role="tablist" aria-label="Shopping journey steps" className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {steps.map((s, i) => (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "flex items-center gap-2 rounded-full border px-4 py-2 text-[14px] transition-colors duration-200",
                  i === active ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
                )}
              >
                <span className="font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
                {s.name}
              </button>
            ))}
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-sand-200">
            <div
              className="h-full rounded-full bg-brand-900 transition-[width] duration-300"
              style={{ width: `${((active + 1) / count) * 100}%` }}
            />
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
          <div className="overflow-hidden rounded-[22px] border-[1.5px] border-sand-200 bg-white">
            <div className="flex h-9 items-center gap-1.5 bg-brand-100 px-3">
              <span className="size-[9px] rounded-full bg-sand-300" />
              <span className="size-[9px] rounded-full bg-sand-300" />
              <span className="size-[9px] rounded-full bg-sand-300" />
              <span className="ml-3 truncate font-mono text-[11px] text-muted">{step.url}</span>
            </div>
            <div className="flex min-h-[220px] flex-col items-center justify-center gap-3 p-8 text-center">
              <span className="font-mono text-[13px] text-brand-500">
                {String(active + 1).padStart(2, "0")} · {step.name}
              </span>
              <Heading variant="h4" as="h3" className="max-w-[360px]">
                {step.head}
              </Heading>
            </div>
          </div>

          <aside className="flex flex-col gap-5 rounded-[22px] border border-sand-300 bg-white p-7">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">The customer</span>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{step.customer}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">What we build</span>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{step.build}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Behind the scenes</span>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{step.ops}</p>
            </div>
          </aside>
        </div>
      </Reveal>

      <p className="m-0 text-[13px] text-muted">{journey.note}</p>
    </Section>
  );
}
