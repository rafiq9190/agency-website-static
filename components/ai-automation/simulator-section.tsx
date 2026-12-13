"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { simulator } from "@/content/ai-automation";
import { cn } from "@/lib/cn";

const STEP_COUNT = 7;

export function SimulatorSection() {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  const scenario = simulator.scenarios[scenarioIndex];
  const step = scenario.steps[stepIndex];

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setStepIndex((i) => {
        if (i >= STEP_COUNT - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, 2000);
    return () => clearInterval(timer);
  }, [playing]);

  function pickScenario(i: number) {
    setScenarioIndex(i);
    setStepIndex(0);
    setPlaying(false);
  }

  function reset() {
    setStepIndex(0);
    setPlaying(false);
  }

  return (
    <Section id="simulator" tone="wash" containerClassName="flex flex-col gap-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionIntro intro={simulator.intro} className="flex-[1_1_auto]" />
        <div role="group" aria-label="Choose a scenario" className="flex flex-wrap gap-2">
          {simulator.scenarios.map((scn, i) => (
            <button
              key={scn.name}
              type="button"
              aria-pressed={i === scenarioIndex}
              onClick={() => pickScenario(i)}
              className={cn(
                "min-h-10 rounded-full border px-4 text-[14px] transition-colors duration-200",
                i === scenarioIndex ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 bg-white text-muted hover:border-brand-900 hover:text-brand-900",
              )}
            >
              {scn.name}
            </button>
          ))}
        </div>
      </div>

      <Reveal className="grid gap-5 lg:grid-cols-[220px_1fr_240px]">
        <ol aria-label="Workflow steps" className="m-0 flex list-none flex-col gap-1.5 p-0">
          {simulator.stepNames.map((name, i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={i === stepIndex}
                onClick={() => {
                  setStepIndex(i);
                  setPlaying(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-left transition-colors duration-200",
                  i === stepIndex ? "border-brand-900 bg-white" : i < stepIndex ? "border-sand-300 bg-white/60" : "border-sand-200 bg-white/30",
                )}
              >
                <span className="font-mono text-[11px] text-brand-500">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[13.5px] font-medium text-brand-900">{name}</span>
                {i < stepIndex && (
                  <span aria-hidden="true" className="ml-auto text-success-700">
                    ✓
                  </span>
                )}
              </button>
            </li>
          ))}
        </ol>

        <div aria-live="polite" className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-6">
          <div className="flex items-center gap-2.5">
            <span className="size-[9px] rounded-full bg-sand-300" />
            <span className="size-[9px] rounded-full bg-sand-300" />
            <span className="size-[9px] rounded-full bg-sand-300" />
            <span className="ml-2 font-mono text-[11px] text-muted">{step.sys}</span>
            {step.ai && (
              <span className="ml-auto rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-semibold text-brand-500">AI step</span>
            )}
            {step.rule && (
              <span className="ml-auto rounded-full bg-sand-200 px-2.5 py-1 text-[11px] font-semibold text-muted">Rules · no AI needed</span>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <span className="font-mono text-[12px] text-brand-500">
              Step {stepIndex + 1} of {STEP_COUNT} · {step.sys}
            </span>
            <h3 className="m-0 font-display text-xl font-bold text-brand-900">{step.title}</h3>

            <div className="flex flex-col gap-2">
              {step.rows.map((row) => (
                <div key={row.k} className="flex items-center justify-between gap-3 border-b border-sand-100 py-1.5 text-[14px]">
                  <span className="text-muted">{row.k}</span>
                  <span className="flex items-center gap-1.5 font-semibold text-brand-900">
                    {row.v}
                    {row.ok && (
                      <em aria-label="passed" className="text-success-700 not-italic">
                        ✓
                      </em>
                    )}
                  </span>
                </div>
              ))}
            </div>

            {typeof step.conf === "number" && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-muted">Confidence</span>
                  <strong className="text-brand-900">{step.conf.toFixed(2)}</strong>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-sand-200">
                  <div className="h-full rounded-full bg-brand-500" style={{ width: `${step.conf * 100}%` }} />
                </div>
                <p className="m-0 text-[12.5px] text-muted">{simulator.confidenceNote}</p>
              </div>
            )}

            <p className="m-0 text-[14px] leading-relaxed text-muted">{step.note}</p>
          </div>
        </div>

        <aside className="flex flex-col gap-2.5 rounded-[22px] border border-sand-300 bg-white p-6">
          <span className="font-mono text-[11px] text-brand-500 uppercase">Run log</span>
          <ol className="m-0 flex list-none flex-col gap-2 p-0 text-[13px]">
            {scenario.steps.slice(0, stepIndex + 1).map((s, i) => (
              <li key={s.log} className="flex flex-col gap-0.5 border-b border-sand-100 pb-2">
                <span className="font-mono text-[11px] text-muted">{simulator.stepNames[i]}</span>
                <span className="text-brand-900">{s.log}</span>
              </li>
            ))}
          </ol>
        </aside>
      </Reveal>

      <Reveal className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          aria-label="Previous step"
          onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          className="flex size-11 items-center justify-center rounded-full border border-sand-300 bg-white text-brand-900 hover:border-brand-900"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="min-h-11 rounded-full bg-brand-900 px-5 text-[14px] font-semibold text-white"
        >
          {playing ? "❚❚ Pause" : "▶ Run workflow"}
        </button>
        <button
          type="button"
          aria-label="Next step"
          onClick={() => setStepIndex((i) => Math.min(STEP_COUNT - 1, i + 1))}
          className="flex size-11 items-center justify-center rounded-full border border-sand-300 bg-white text-brand-900 hover:border-brand-900"
        >
          →
        </button>
        <button type="button" onClick={reset} className="min-h-11 cursor-pointer border-0 bg-transparent px-2 text-[14px] text-muted underline">
          Reset
        </button>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand-200">
          <div
            className="h-full rounded-full bg-brand-900 transition-[width] duration-300"
            style={{ width: `${((stepIndex + 1) / STEP_COUNT) * 100}%` }}
          />
        </div>
        <span className="font-mono text-[11px] text-muted uppercase">Illustrative simulation · fictional data</span>
      </Reveal>
    </Section>
  );
}
