"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { calculator } from "@/content/ai-automation";
import { cn } from "@/lib/cn";
import { withQuery } from "@/lib/url";

export function CalculatorSection() {
  const [procs, setProcs] = useState<string[]>([]);
  const [team, setTeam] = useState(calculator.defaults.team);
  const [hours, setHours] = useState(calculator.defaults.hours);
  const [share, setShare] = useState(calculator.defaults.share);

  function toggleProc(value: string) {
    setProcs((prev) => (prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]));
  }

  const shareValue = calculator.shares.find((s) => s.value === share)?.share ?? 0.5;

  const totWeek = team * hours;
  const hrsWeek = Math.round(totWeek * shareValue * 10) / 10;
  const hrsYear = Math.round(hrsWeek * calculator.workingWeeksPerYear);
  const fteWeeks = Math.round((hrsYear / calculator.fteHoursPerWeek) * 10) / 10;
  const sharePct = Math.round(shareValue * 100);

  const ideas = useMemo(() => procs.map((p) => calculator.ideaMap[p]).filter(Boolean).slice(0, 2), [procs]);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (procs.length) params.set("procs", procs.join(","));
    params.set("team", String(team));
    params.set("hours", String(hours));
    params.set("share", share);
    params.set("service", "ai-automation");
    return params.toString();
  }, [procs, team, hours, share]);

  function reset() {
    setProcs([]);
    setTeam(calculator.defaults.team);
    setHours(calculator.defaults.hours);
    setShare(calculator.defaults.share);
  }

  return (
    <Section id="calculator" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={calculator.intro} />

      <Reveal className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
        <div className="flex flex-col gap-3.5">
          <fieldset className="m-0 rounded-[22px] border border-sand-300 bg-white p-6">
            <legend className="mb-3.5 flex items-center gap-2.5 px-0 font-display text-lg font-bold">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                1
              </span>
              Which work is repetitive today?
              <span className="text-[15px] font-normal text-muted">(choose any)</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {calculator.procs.map((opt) => {
                const active = procs.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleProc(opt.value)}
                    className={cn(
                      "min-h-11 rounded-full border px-4 text-[15px] transition-colors duration-200",
                      active ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
                    )}
                  >
                    {active ? `✓ ${opt.label}` : opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="m-0 rounded-[22px] border border-sand-300 bg-white p-6">
            <legend className="mb-3.5 flex items-center gap-2.5 px-0 font-display text-lg font-bold">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                2
              </span>
              How many people do this work?
            </legend>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={1}
                max={25}
                step={1}
                value={team}
                onChange={(e) => setTeam(Number(e.target.value))}
                aria-label="People doing repetitive work"
                aria-valuetext={`${team} people`}
                className="h-1.5 flex-1 accent-brand-900"
              />
              <output className="min-w-[90px] text-right font-mono text-[14px] text-brand-900">{team} people</output>
            </div>
          </fieldset>

          <fieldset className="m-0 rounded-[22px] border border-sand-300 bg-white p-6">
            <legend className="mb-3.5 flex items-center gap-2.5 px-0 font-display text-lg font-bold">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                3
              </span>
              Hours each person spends on it per week
            </legend>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                aria-label="Hours per person per week"
                aria-valuetext={`${hours} hours`}
                className="h-1.5 flex-1 accent-brand-900"
              />
              <output className="min-w-[90px] text-right font-mono text-[14px] text-brand-900">{hours} hrs/wk</output>
            </div>
          </fieldset>

          <fieldset className="m-0 rounded-[22px] border border-sand-300 bg-white p-6">
            <legend className="mb-3.5 flex items-center gap-2.5 px-0 font-display text-lg font-bold">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                4
              </span>
              How much could realistically be automated?
            </legend>
            <div className="flex flex-wrap gap-2">
              {calculator.shares.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={share === opt.value}
                  onClick={() => setShare(opt.value)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-[15px] transition-colors duration-200",
                    share === opt.value ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <aside aria-live="polite" className="flex flex-col gap-4 rounded-[28px] border border-brand-300 bg-white p-7 lg:sticky lg:top-28">
          <span className="font-mono text-[13px] text-brand-900">Your estimate</span>
          <div className="flex items-end gap-2">
            <strong className="font-display text-5xl font-extrabold text-brand-900">{hrsWeek}</strong>
            <span className="pb-1.5 text-[15px] text-muted">hours a week back</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-sand-200">
            <div className="h-full rounded-full bg-brand-900 transition-[width] duration-300" style={{ width: `${sharePct}%` }} />
          </div>

          <div className="flex flex-col gap-2 text-[15px]">
            <div className="flex justify-between gap-3 border-b border-sand-100 py-2">
              <span className="text-muted">Repetitive time today</span>
              <strong className="text-brand-900">{totWeek} h / week</strong>
            </div>
            <div className="flex justify-between gap-3 border-b border-sand-100 py-2">
              <span className="text-muted">Per year (46 working weeks)</span>
              <strong className="text-brand-900">{hrsYear} hours</strong>
            </div>
            <div className="flex justify-between gap-3 py-2">
              <span className="text-muted">Equivalent to</span>
              <strong className="text-brand-900">{fteWeeks} full-time weeks</strong>
            </div>
          </div>

          {ideas.length > 0 && (
            <div className="flex flex-col gap-1.5 rounded-[16px] border border-brand-300 bg-brand-100 p-4">
              <span className="font-mono text-[10px] tracking-[0.08em] text-brand-900 uppercase">Good first automations</span>
              {ideas.map((idea) => (
                <p key={idea} className="m-0 text-[14px] leading-relaxed text-brand-900">
                  {idea}
                </p>
              ))}
            </div>
          )}

          <ButtonLink href={withQuery(calculator.cta.href, query)} variant="primary" arrow className="justify-center">
            {calculator.cta.label}
          </ButtonLink>

          <p className="m-0 text-[13px] leading-relaxed text-muted">{calculator.note}</p>

          <button
            type="button"
            onClick={reset}
            className="min-h-11 self-start cursor-pointer border-0 bg-transparent p-0 text-[14px] text-muted underline"
          >
            {calculator.resetLabel}
          </button>
        </aside>
      </Reveal>
    </Section>
  );
}
