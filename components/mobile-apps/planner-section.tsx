"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { planner, type PlannerQuestion } from "@/content/mobile-apps";
import { cn } from "@/lib/cn";
import { withQuery } from "@/lib/url";

type Answers = {
  type: string | null;
  platforms: string[];
  backend: string | null;
  features: string[];
};

const empty: Answers = { type: null, platforms: [], backend: null, features: [] };

function labelFor(question: PlannerQuestion, value: string) {
  return question.options.find((o) => o.value === value)?.label ?? value;
}

function OptionButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "min-h-11 rounded-full border px-4 text-[15px] transition-colors duration-200",
        active ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
      )}
    >
      {children}
    </button>
  );
}

export function PlannerSection() {
  const [answers, setAnswers] = useState<Answers>(empty);

  const questions = planner.questions;

  function pick(question: PlannerQuestion, value: string) {
    setAnswers((prev) => {
      if (question.multi) {
        const key = question.key as "platforms" | "features";
        const current = prev[key];
        const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
        return { ...prev, [key]: next };
      }
      const key = question.key as "type" | "backend";
      return { ...prev, [key]: prev[key] === value ? null : value };
    });
  }

  const answeredCount = useMemo(
    () =>
      [answers.type, answers.backend].filter(Boolean).length +
      (answers.platforms.length > 0 ? 1 : 0) +
      (answers.features.length > 0 ? 1 : 0),
    [answers],
  );

  const ready = answeredCount === questions.length;

  const advice = useMemo(() => {
    if (answers.backend === "new") return planner.advice.newBackend;
    if (answers.type === "rebuild") return planner.advice.rebuild;
    return null;
  }, [answers.backend, answers.type]);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (answers.type) params.set("type", answers.type);
    if (answers.platforms.length) params.set("platforms", answers.platforms.join(","));
    if (answers.backend) params.set("backend", answers.backend);
    if (answers.features.length) params.set("features", answers.features.join(","));
    params.set("service", "mobile-apps");
    return params.toString();
  }, [answers.type, answers.platforms, answers.backend, answers.features]);

  const href = withQuery(planner.cta.href, query);

  return (
    <Section id="planner" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={planner.intro} />

      <Reveal className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
        <div className="flex flex-col gap-3.5">
          {questions.map((question, i) => (
            <fieldset key={question.key} className="m-0 rounded-[22px] border border-sand-300 bg-white p-6">
              <legend className="mb-3.5 flex items-center gap-2.5 px-0 font-display text-lg font-bold">
                <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                  {i + 1}
                </span>
                {question.label}
                {question.hint && <span className="text-[15px] font-normal text-muted">{question.hint}</span>}
              </legend>
              <div className="flex flex-wrap gap-2">
                {question.options.map((option) => {
                  const active = question.multi
                    ? (answers[question.key as "platforms" | "features"] as string[]).includes(option.value)
                    : answers[question.key as "type" | "backend"] === option.value;
                  return (
                    <OptionButton key={option.value} active={active} onClick={() => pick(question, option.value)}>
                      {question.multi && active ? `✓ ${option.label}` : option.label}
                    </OptionButton>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        <aside aria-live="polite" className="flex flex-col gap-4 rounded-[28px] border border-brand-300 bg-white p-7 lg:sticky lg:top-28">
          <span className="text-[13px] font-semibold text-brand-500">{planner.briefTitle}</span>
          <dl className="m-0 grid grid-cols-[110px_1fr] gap-x-3.5 gap-y-2.5 text-[15px]">
            <dt className="text-muted">{planner.briefLabels.type}</dt>
            <dd className="m-0 text-brand-900">{answers.type ? labelFor(questions[0], answers.type) : "—"}</dd>
            <dt className="text-muted">{planner.briefLabels.platforms}</dt>
            <dd className="m-0 text-brand-900">
              {answers.platforms.length ? answers.platforms.map((v) => labelFor(questions[1], v)).join(", ") : "—"}
            </dd>
            <dt className="text-muted">{planner.briefLabels.backend}</dt>
            <dd className="m-0 text-brand-900">{answers.backend ? labelFor(questions[2], answers.backend) : "—"}</dd>
            <dt className="text-muted">{planner.briefLabels.features}</dt>
            <dd className="m-0 text-brand-900">
              {answers.features.length ? answers.features.map((v) => labelFor(questions[3], v)).join(", ") : "—"}
            </dd>
          </dl>

          <div className="flex flex-col gap-2 text-[13px] text-muted">
            <span>
              {answeredCount} of {questions.length} answered
            </span>
            <div className="h-1.5 overflow-hidden rounded-full bg-sand-200">
              <div
                className="h-full rounded-full bg-brand-900 transition-[width] duration-300"
                style={{ width: `${(answeredCount / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {advice && (
            <div className="flex flex-col gap-1 rounded-[16px] border border-brand-300 bg-brand-100 p-4">
              <span className="font-mono text-[10px] tracking-[0.08em] text-brand-900 uppercase">A note from us</span>
              <p className="m-0 text-[14px] leading-relaxed text-brand-900">{advice}</p>
            </div>
          )}

          {ready && !advice && (
            <p className="m-0 text-[15px] leading-relaxed text-muted">That&rsquo;s everything. We&rsquo;ll turn this into a written proposal.</p>
          )}

          <ButtonLink href={href} variant="primary" arrow className="justify-center">
            {planner.cta.label}
          </ButtonLink>

          <button
            type="button"
            onClick={() => setAnswers(empty)}
            className="min-h-11 self-start cursor-pointer border-0 bg-transparent p-0 text-[14px] text-muted underline"
          >
            {planner.resetLabel}
          </button>
        </aside>
      </Reveal>
    </Section>
  );
}
