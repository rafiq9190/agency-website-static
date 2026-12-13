"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { planner, type PlannerQuestion } from "@/content/mvp";
import { cn } from "@/lib/cn";
import { withQuery } from "@/lib/url";

type Answers = { stage: string | null; type: string | null; goal: string | null; budget: string | null; description: string };

const empty: Answers = { stage: null, type: null, goal: null, budget: null, description: "" };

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
    setAnswers((prev) => ({ ...prev, [question.key]: prev[question.key] === value ? null : value }));
  }

  const answeredCount = useMemo(
    () => [answers.stage, answers.type, answers.goal, answers.budget].filter(Boolean).length + (answers.description.trim() ? 1 : 0),
    [answers],
  );

  const ready = answeredCount === questions.length + 1;

  const advice = useMemo(() => {
    if (answers.stage === "idea") return planner.advice.idea;
    if (answers.stage === "rebuild") return planner.advice.rebuild;
    return null;
  }, [answers.stage]);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    if (answers.stage) params.set("stage", answers.stage);
    if (answers.type) params.set("type", answers.type);
    if (answers.goal) params.set("goal", answers.goal);
    if (answers.budget) params.set("budget", answers.budget);
    if (answers.description.trim()) params.set("desc", answers.description.trim());
    params.set("service", "mvp");
    return params.toString();
  }, [answers.stage, answers.type, answers.goal, answers.budget, answers.description]);

  const href = withQuery(planner.cta.href, query);

  return (
    <Section id="planner" tone="wash" containerClassName="flex flex-col gap-11">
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
                {question.options.map((option) => (
                  <OptionButton key={option.value} active={answers[question.key] === option.value} onClick={() => pick(question, option.value)}>
                    {option.label}
                  </OptionButton>
                ))}
              </div>
            </fieldset>
          ))}

          <fieldset className="m-0 rounded-[22px] border border-sand-300 bg-white p-6">
            <legend className="mb-3.5 flex items-center gap-2.5 px-0 font-display text-lg font-bold">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                {questions.length + 1}
              </span>
              {planner.descriptionLabel}
            </legend>
            <label className="flex flex-col gap-1.5">
              <span className="self-end font-mono text-[12px] text-muted">
                {answers.description.length} / {planner.descriptionMax}
              </span>
              <textarea
                rows={3}
                maxLength={planner.descriptionMax}
                placeholder={planner.descriptionPlaceholder}
                value={answers.description}
                onChange={(e) => setAnswers((prev) => ({ ...prev, description: e.target.value }))}
                aria-label="Short product description"
                className="min-h-[96px] resize-none rounded-[16px] border border-sand-300 p-3.5 text-[15px] text-brand-900 outline-none focus:border-brand-900"
              />
            </label>
            <p className="m-0 mt-2 text-[13px] text-muted">{planner.descriptionNote}</p>
          </fieldset>
        </div>

        <aside aria-live="polite" className="flex flex-col gap-4 rounded-[28px] border border-brand-300 bg-white p-7 lg:sticky lg:top-28">
          <span className="text-[13px] font-semibold text-brand-500">{planner.briefTitle}</span>
          <dl className="m-0 grid grid-cols-[110px_1fr] gap-x-3.5 gap-y-2.5 text-[15px]">
            <dt className="text-muted">{planner.briefLabels.stage}</dt>
            <dd className="m-0 text-brand-900">{answers.stage ? labelFor(questions[0], answers.stage) : "—"}</dd>
            <dt className="text-muted">{planner.briefLabels.type}</dt>
            <dd className="m-0 text-brand-900">{answers.type ? labelFor(questions[1], answers.type) : "—"}</dd>
            <dt className="text-muted">{planner.briefLabels.goal}</dt>
            <dd className="m-0 text-brand-900">{answers.goal ? labelFor(questions[2], answers.goal) : "—"}</dd>
            <dt className="text-muted">{planner.briefLabels.budget}</dt>
            <dd className="m-0 text-brand-900">{answers.budget ? labelFor(questions[3], answers.budget) : "—"}</dd>
            <dt className="text-muted">{planner.briefLabels.description}</dt>
            <dd className="m-0 truncate text-brand-900">{answers.description.trim() || "—"}</dd>
          </dl>

          <div className="flex flex-col gap-2 text-[13px] text-muted">
            <span>
              {answeredCount} of {questions.length + 1} answered
            </span>
            <div className="h-1.5 overflow-hidden rounded-full bg-sand-200">
              <div
                className="h-full rounded-full bg-brand-900 transition-[width] duration-300"
                style={{ width: `${(answeredCount / (questions.length + 1)) * 100}%` }}
              />
            </div>
          </div>

          {advice && (
            <div className="flex flex-col gap-1 rounded-[16px] border border-brand-300 bg-brand-100 p-4">
              <span className="font-mono text-[10px] tracking-[0.08em] text-brand-900 uppercase">Suggested starting point</span>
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
