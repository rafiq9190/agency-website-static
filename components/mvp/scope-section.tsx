"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { scope, type ScopeStatus } from "@/content/mvp";
import { cn } from "@/lib/cn";
import { withQuery } from "@/lib/url";

function defaultsFor(categoryKey: string): Record<string, ScopeStatus> {
  const category = scope.categories.find((c) => c.key === categoryKey);
  const map: Record<string, ScopeStatus> = {};
  category?.features.forEach((f) => {
    map[f.key] = f.status;
  });
  return map;
}

export function ScopeSection() {
  const [activeKey, setActiveKey] = useState(scope.categories[0].key);
  const [assignments, setAssignments] = useState<Record<string, Record<string, ScopeStatus>>>(() => {
    const initial: Record<string, Record<string, ScopeStatus>> = {};
    scope.categories.forEach((c) => {
      initial[c.key] = defaultsFor(c.key);
    });
    return initial;
  });

  const category = scope.categories.find((c) => c.key === activeKey) ?? scope.categories[0];
  const statuses = assignments[activeKey];

  function setStatus(featureKey: string, status: ScopeStatus) {
    setAssignments((prev) => ({ ...prev, [activeKey]: { ...prev[activeKey], [featureKey]: status } }));
  }

  function resetCategory() {
    setAssignments((prev) => ({ ...prev, [activeKey]: defaultsFor(activeKey) }));
  }

  const v1 = useMemo(() => category.features.filter((f) => statuses[f.key] === "v1"), [category, statuses]);
  const next = useMemo(() => category.features.filter((f) => statuses[f.key] === "next"), [category, statuses]);
  const later = useMemo(() => category.features.filter((f) => statuses[f.key] === "later"), [category, statuses]);

  const hasWarn = v1.length > scope.warnThreshold;

  const query = useMemo(() => {
    const params = new URLSearchParams();
    params.set("type", activeKey);
    if (v1.length) params.set("v1", v1.map((f) => f.key).join(","));
    params.set("service", "mvp");
    return params.toString();
  }, [activeKey, v1]);

  const href = withQuery(scope.cta.href, query);

  return (
    <Section id="scope" containerClassName="flex flex-col gap-9">
      <SectionIntro intro={scope.intro} />

      <Reveal role="group" aria-label="Product type" className="flex flex-wrap gap-2.5">
        {scope.categories.map((c) => {
          const active = c.key === activeKey;
          return (
            <button
              key={c.key}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveKey(c.key)}
              className={cn(
                "flex flex-col gap-0.5 rounded-2xl border px-4 py-2.5 text-left transition-colors duration-200",
                active ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white text-brand-900 hover:border-brand-900",
              )}
            >
              <b className="text-[14px]">{c.name}</b>
              <span className={cn("text-[12px]", active ? "text-brand-200" : "text-muted")}>{c.brief}</span>
            </button>
          );
        })}
      </Reveal>

      <Reveal delay={80} className="grid gap-5 lg:grid-cols-[1.15fr_1fr_0.85fr]">
        <div className="flex flex-col gap-3.5 rounded-[22px] border border-sand-300 bg-white p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Features &amp; requirements</span>
            <span className="rounded-full bg-sand-100 px-2.5 py-1 text-[12px] font-semibold text-brand-900">{category.name}</span>
          </div>
          <p className="m-0 text-[14px] text-muted">{category.brief}</p>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {category.features.map((f) => {
              const status = statuses[f.key];
              return (
                <li key={f.key} className="flex flex-wrap items-center justify-between gap-2 border-t border-sand-100 py-2 first:border-t-0">
                  <span className="text-[14px] text-brand-900">
                    {f.name}
                    {f.core && <em className="ml-2 rounded-full bg-gold-400 px-2 py-0.5 text-[10px] font-semibold text-brand-900 not-italic">Core job</em>}
                  </span>
                  <span role="group" aria-label={`Move ${f.name}`} className="flex gap-1">
                    {(["v1", "next", "later"] as ScopeStatus[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={status === s}
                        onClick={() => setStatus(f.key, s)}
                        className={cn(
                          "min-h-8 rounded-full border px-3 text-[12px] font-semibold capitalize transition-colors duration-200",
                          status === s ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
                        )}
                      >
                        {s === "v1" ? "V1" : s}
                      </button>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="flex flex-col gap-3.5 rounded-[22px] border border-brand-300 bg-brand-100 p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{scope.v1Label}</span>
            <span className="rounded-full bg-white px-2.5 py-1 text-[12px] font-semibold text-brand-900">{scope.countLabel(v1.length)}</span>
          </div>
          {v1.length === 0 ? (
            <span className="text-[14px] text-muted">No modules yet</span>
          ) : (
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {v1.map((f) => (
                <li key={f.key} className="flex items-center gap-2.5 rounded-xl border border-brand-300 bg-white px-3.5 py-2.5 text-[14px] text-brand-900">
                  <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-brand-500" />
                  {f.name}
                </li>
              ))}
            </ul>
          )}
          {hasWarn && (
            <div className="flex flex-col gap-1 rounded-[14px] border border-gold-400 bg-white p-3.5">
              <span className="font-mono text-[10px] tracking-[0.08em] text-brand-900 uppercase">Scope check</span>
              <p className="m-0 text-[13px] leading-relaxed text-brand-900">{scope.warnText(v1.length)}</p>
            </div>
          )}
          <p className="m-0 text-[12px] leading-relaxed text-muted">{scope.disc}</p>
        </div>

        <div className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-6">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Product roadmap</span>
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-brand-900">
              {scope.nextLabel} <em className="text-[12px] font-normal text-muted not-italic">{scope.nextHint}</em>
            </span>
            {next.length === 0 ? (
              <span className="text-[13px] text-muted">{scope.emptyNext}</span>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {next.map((f) => (
                  <span key={f.key} className="rounded-full bg-sand-100 px-2.5 py-1 text-[12px] text-brand-900">
                    {f.name}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[13px] font-semibold text-brand-900">
              {scope.laterLabel} <em className="text-[12px] font-normal text-muted not-italic">{scope.laterHint}</em>
            </span>
            {later.length === 0 ? (
              <span className="text-[13px] text-muted">{scope.emptyLater}</span>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {later.map((f) => (
                  <span key={f.key} className="rounded-full bg-sand-50 px-2.5 py-1 text-[12px] text-muted">
                    {f.name}
                  </span>
                ))}
              </div>
            )}
          </div>
          <button type="button" onClick={resetCategory} className="min-h-9 self-start cursor-pointer border-0 bg-transparent p-0 text-[13px] text-muted underline">
            {scope.resetLabel}
          </button>
          <ButtonLink href={href} variant="primary" arrow className="justify-center">
            {scope.cta.label}
          </ButtonLink>
        </div>
      </Reveal>

      <p className="m-0 text-[14px] text-muted">
        <span className="mr-2 rounded-full border border-sand-300 px-2.5 py-1 text-[12px]">Illustrative · fictional products</span>
        {scope.disclaimer.replace("Illustrative · fictional products. ", "")}
      </p>
    </Section>
  );
}
