"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { studio } from "@/content/headless-cms";
import { cn } from "@/lib/cn";

type Fields = { headline: string; description: string; cta: string; swatch: number };

const empty: Fields = {
  headline: studio.defaults.headline,
  description: studio.defaults.description,
  cta: studio.defaults.cta,
  swatch: 0,
};

export function StudioSection() {
  const [tab, setTab] = useState(0);
  const [fields, setFields] = useState<Fields>(empty);
  const [showJson, setShowJson] = useState(false);

  const accent = studio.swatches[fields.swatch];

  const json = useMemo(
    () =>
      JSON.stringify(
        {
          page: "homepage",
          section: "hero",
          fields: { headline: fields.headline, description: fields.description, cta: fields.cta },
          theme: { accent: accent.hex },
        },
        null,
        2,
      ),
    [fields, accent],
  );

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <Section id="studio" tone="wash" containerClassName="flex flex-col gap-9">
      <SectionIntro intro={studio.intro} />

      <Reveal className="flex flex-col gap-6">
        <div role="tablist" aria-label="Studio panels" className="flex flex-wrap gap-2">
          {studio.tabs.map((name, i) => (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={i === tab}
              onClick={() => setTab(i)}
              className={cn(
                "min-h-10 rounded-full border px-4 text-[14px] transition-colors duration-200",
                i === tab ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 bg-white text-muted hover:border-brand-900 hover:text-brand-900",
              )}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1fr_1fr]">
          <div className={cn("flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-6", tab === 0 ? "flex" : "hidden lg:flex")}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Content editor</span>
              <span className="rounded-full bg-sand-100 px-2.5 py-1 text-[11px] text-muted">Homepage · Hero</span>
            </div>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-brand-900">
              <span className="flex justify-between">
                Headline <span className="font-normal text-muted">{fields.headline.length} / 60</span>
              </span>
              <input
                type="text"
                maxLength={60}
                value={fields.headline}
                onChange={(e) => update("headline", e.target.value)}
                className="min-h-10 rounded-lg border border-sand-300 px-3 text-[14px] font-normal text-brand-900"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-brand-900">
              <span className="flex justify-between">
                Description <span className="font-normal text-muted">{fields.description.length} / 160</span>
              </span>
              <textarea
                rows={3}
                maxLength={160}
                value={fields.description}
                onChange={(e) => update("description", e.target.value)}
                className="rounded-lg border border-sand-300 px-3 py-2 text-[14px] font-normal text-brand-900"
              />
            </label>
            <label className="flex flex-col gap-1.5 text-[13px] font-semibold text-brand-900">
              <span className="flex justify-between">
                Button text <span className="font-normal text-muted">{fields.cta.length} / 24</span>
              </span>
              <input
                type="text"
                maxLength={24}
                value={fields.cta}
                onChange={(e) => update("cta", e.target.value)}
                className="min-h-10 rounded-lg border border-sand-300 px-3 text-[14px] font-normal text-brand-900"
              />
            </label>
            <fieldset className="m-0 flex flex-col gap-2 border-0 p-0">
              <legend className="mb-1 text-[13px] font-semibold text-brand-900">Brand accent</legend>
              <div className="flex gap-2">
                {studio.swatches.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={i === fields.swatch}
                    aria-label={s.name}
                    onClick={() => update("swatch", i)}
                    style={{ background: s.hex }}
                    className={cn("size-7 rounded-full border-2", i === fields.swatch ? "border-brand-900" : "border-transparent")}
                  />
                ))}
              </div>
            </fieldset>
            <div className="flex items-center justify-between border-t border-sand-100 pt-3.5">
              <span className="flex items-center gap-1.5 text-[13px] text-success-700">
                <span className="size-[7px] rounded-full bg-success-700" />
                Synced
              </span>
              <button type="button" onClick={() => setFields(empty)} className="cursor-pointer border-0 bg-transparent p-0 text-[13px] text-muted underline">
                {studio.resetLabel}
              </button>
            </div>
          </div>

          <div className={cn("flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-6", tab === 1 ? "flex" : "hidden lg:flex")}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Content API</span>
              <button
                type="button"
                aria-pressed={showJson}
                onClick={() => setShowJson((v) => !v)}
                className={cn(
                  "rounded-full border px-3 py-1 text-[11px] font-semibold",
                  showJson ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 text-muted",
                )}
              >
                JSON
              </button>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-sand-100 px-3 py-2 font-mono text-[12px]">
              <span className="rounded bg-success-100 px-1.5 py-0.5 font-semibold text-success-700">GET</span>
              <span className="text-muted">/api/content/homepage</span>
              <span className="ml-auto font-semibold text-success-700">200</span>
            </div>
            {showJson ? (
              <pre className="m-0 max-h-[220px] overflow-auto rounded-lg bg-brand-900 p-3.5 font-mono text-[11.5px] leading-relaxed text-brand-200">
                {json}
              </pre>
            ) : (
              <>
                <div aria-hidden="true" className="flex items-center justify-center gap-2 py-2 font-mono text-[11px] text-muted">
                  <span className="rounded-full border border-sand-300 px-2.5 py-1">CMS</span>
                  <span>→</span>
                  <span className="rounded-full border border-brand-900 bg-brand-100 px-2.5 py-1 font-semibold text-brand-900">API</span>
                  <span>→</span>
                  <span className="flex gap-1.5">
                    <span className="rounded-full border border-sand-300 px-2.5 py-1">Website</span>
                    <span className="rounded-full border border-sand-300 px-2.5 py-1">App</span>
                  </span>
                </div>
                <p className="m-0 text-[13px] leading-relaxed text-muted">{studio.apiNote}</p>
              </>
            )}
          </div>

          <div className={cn("flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-6", tab === 2 ? "flex" : "hidden lg:flex")}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">Front-end preview</span>
              <span className="rounded-full bg-sand-100 px-2.5 py-1 text-[11px] text-muted">Same content, two designs</span>
            </div>

            <div className="overflow-hidden rounded-xl border border-sand-200">
              <div className="flex items-center gap-1.5 bg-sand-100 px-3 py-2">
                <span className="size-[7px] rounded-full bg-sand-300" />
                <span className="size-[7px] rounded-full bg-sand-300" />
                <span className="size-[7px] rounded-full bg-sand-300" />
                <span className="ml-2 font-mono text-[10px] text-muted">{studio.url}</span>
              </div>
              <div className="flex flex-col gap-2.5 p-4">
                <div className="flex items-center gap-3 text-[11px] text-muted">
                  <b className="text-brand-900">{studio.brand}</b>
                  {studio.nav.map((n) => (
                    <span key={n}>{n}</span>
                  ))}
                </div>
                <h4 className="m-0 font-display text-[17px] font-bold text-brand-900">{fields.headline}</h4>
                <p className="m-0 text-[12.5px] leading-relaxed text-muted">{fields.description}</p>
                <span className="self-start rounded-full px-3 py-1.5 text-[11px] font-semibold text-white" style={{ background: accent.hex }}>
                  {fields.cta}
                </span>
              </div>
            </div>

            <div className="mx-auto w-[160px] overflow-hidden rounded-2xl border-[6px] border-brand-900 bg-white">
              <div className="flex flex-col gap-2 p-3">
                <span className="text-[10px] font-semibold text-brand-900">{studio.brand}</span>
                <div className="flex flex-col gap-1.5 rounded-lg border border-sand-200 p-2.5">
                  <b className="text-[11px] text-brand-900">{fields.headline}</b>
                  <span className="text-[9px] leading-snug text-muted">{fields.description}</span>
                </div>
                <span className="self-start rounded-full px-2.5 py-1 text-[9px] font-semibold text-white" style={{ background: accent.hex }}>
                  {fields.cta}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <p className="m-0 text-[14px] text-muted">
        <span className="mr-2 rounded-full border border-sand-300 px-2.5 py-1 font-mono text-[11px] uppercase">Illustrative demonstration</span>
        {studio.footnote}
      </p>
    </Section>
  );
}
