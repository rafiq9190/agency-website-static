"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { lab } from "@/content/seo";
import { cn } from "@/lib/cn";

function scoreColor(score: number) {
  if (score >= 80) return "text-success-700";
  if (score >= 50) return "text-gold-600";
  return "text-brand-900";
}

export function LabSection() {
  const [areaIndex, setAreaIndex] = useState(0);
  const [showAfter, setShowAfter] = useState(false);

  const area = lab.areas[areaIndex];
  const score = showAfter ? area.after : area.before;
  const note = showAfter ? area.afterNote : area.beforeNote;
  const state = showAfter ? lab.after : lab.before;

  const overall = useMemo(() => {
    const key = showAfter ? "after" : "before";
    const total = lab.areas.reduce((sum, a) => sum + a[key], 0);
    return Math.round(total / lab.areas.length);
  }, [showAfter]);

  return (
    <Section id="lab" tone="wash" containerClassName="flex flex-col gap-9">
      <SectionIntro intro={lab.intro} />

      <Reveal className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Choose an area to inspect">
            {lab.areas.map((a, i) => (
              <button
                key={a.key}
                type="button"
                aria-pressed={i === areaIndex}
                onClick={() => setAreaIndex(i)}
                className={cn(
                  "min-h-10 rounded-full border px-4 text-[14px] transition-colors duration-200",
                  i === areaIndex
                    ? "border-brand-900 bg-brand-900 font-semibold text-white"
                    : "border-sand-300 bg-white text-muted hover:border-brand-900 hover:text-brand-900",
                )}
              >
                {a.label}
              </button>
            ))}
          </div>

          <div role="group" aria-label="Before or after the audit" className="flex rounded-full border border-sand-300 bg-white p-1">
            <button
              type="button"
              aria-pressed={!showAfter}
              onClick={() => setShowAfter(false)}
              className={cn(
                "min-h-9 rounded-full px-4 text-[13px] font-semibold transition-colors duration-200",
                !showAfter ? "bg-brand-900 text-white" : "text-muted",
              )}
            >
              Before
            </button>
            <button
              type="button"
              aria-pressed={showAfter}
              onClick={() => setShowAfter(true)}
              className={cn(
                "min-h-9 rounded-full px-4 text-[13px] font-semibold transition-colors duration-200",
                showAfter ? "bg-brand-900 text-white" : "text-muted",
              )}
            >
              After
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{lab.brand}</span>
              <span className="rounded-full bg-sand-100 px-2.5 py-1 font-mono text-[11px] text-muted">{lab.url}</span>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[13px] font-semibold text-muted">{area.label} score</span>
                <span className={cn("font-display text-[52px] font-extrabold leading-none", scoreColor(score))}>{score}</span>
              </div>
              <span
                className={cn(
                  "rounded-full px-3 py-1.5 text-[12px] font-semibold",
                  showAfter ? "bg-success-100 text-success-700" : "bg-sand-100 text-muted",
                )}
              >
                {state.tag}
              </span>
            </div>

            <div className="h-2.5 overflow-hidden rounded-full bg-sand-100">
              <div
                className={cn("h-full rounded-full transition-[width] duration-500", showAfter ? "bg-success-500" : "bg-gold-400")}
                style={{ width: `${score}%` }}
              />
            </div>

            <p className="m-0 text-[14px] leading-relaxed text-muted">{note}</p>
          </div>

          <div className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-7">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Site diagnostics</span>
              <span className={cn("font-display text-[22px] font-extrabold", scoreColor(overall))}>{overall}/100</span>
            </div>
            <span className="text-[13px] text-muted">Average across all five areas, {showAfter ? "after" : "before"} the fixes.</span>
            <ul className="m-0 flex flex-col gap-2.5 p-0 text-[14px] text-brand-900">
              {state.issues.map((issue) => (
                <li key={issue} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", showAfter ? "bg-success-700" : "bg-gold-600")}
                  />
                  {issue}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>

      <p className="m-0 text-[14px] text-muted">
        <span className="mr-2 rounded-full border border-sand-300 px-2.5 py-1 font-mono text-[11px] uppercase">Illustrative demonstration</span>
        {lab.disclaimer}
      </p>
    </Section>
  );
}
