"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { builder } from "@/content/custom-software";
import { cn } from "@/lib/cn";
import { withQuery } from "@/lib/url";

export function BuilderSection() {
  const [selected, setSelected] = useState<string[]>([]);

  function toggle(key: string) {
    setSelected((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }

  const selectedModules = useMemo(
    () => builder.modules.filter((m) => selected.includes(m.key)),
    [selected],
  );

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (selected.length) params.set("modules", selected.join(","));
    params.set("service", "custom-software");
    return params.toString();
  }, [selected]);

  const href = withQuery(builder.cta.href, query);

  return (
    <Section id="builder" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={builder.intro} />

      <Reveal className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-3.5">
          {builder.modules.map((module) => {
            const active = selected.includes(module.key);
            return (
              <button
                key={module.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(module.key)}
                className={cn(
                  "flex flex-col gap-1.5 rounded-[20px] border p-5 text-left transition-colors duration-200",
                  active ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white text-brand-900 hover:border-brand-900",
                )}
              >
                <span className="flex items-center justify-between gap-2 font-display text-base font-bold">
                  {module.label}
                  {active && <span className="font-mono text-[11px]">✓</span>}
                </span>
                <span className={cn("text-[14px] leading-snug", active ? "text-brand-200" : "text-muted")}>
                  {module.blurb}
                </span>
              </button>
            );
          })}
        </div>

        <aside aria-live="polite" className="flex flex-col gap-4 rounded-[28px] border border-brand-300 bg-white p-7 lg:sticky lg:top-28">
          <span className="text-[13px] font-semibold text-brand-500">{builder.summaryTitle}</span>

          {selectedModules.length === 0 ? (
            <p className="m-0 text-[15px] leading-relaxed text-muted">{builder.emptyState}</p>
          ) : (
            <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
              {selectedModules.map((module) => (
                <li key={module.key} className="flex items-center gap-2.5 text-[15px] text-brand-900">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand-500" />
                  {module.label}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-1 text-[13px] text-muted">
            <span>{builder.countNote(selected.length)}</span>
            <span>{builder.averageNote}</span>
          </div>

          <ButtonLink href={href} variant="primary" arrow className="justify-center">
            {builder.cta.label}
          </ButtonLink>

          <button
            type="button"
            onClick={() => setSelected([])}
            className="min-h-11 self-start cursor-pointer border-0 bg-transparent p-0 text-[14px] text-muted underline"
          >
            {builder.resetLabel}
          </button>
        </aside>
      </Reveal>
    </Section>
  );
}
