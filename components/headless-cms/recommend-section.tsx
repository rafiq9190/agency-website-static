"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { recommend } from "@/content/headless-cms";
import { cn } from "@/lib/cn";
import { withQuery } from "@/lib/url";

type Key = "editors" | "current" | "channels" | "size" | "priority";
type Answers = Record<Key, string | null>;

const empty: Answers = { editors: null, current: null, channels: null, size: null, priority: null };

type PlatformKey = "wp" | "strapi" | "sanity" | "contentful" | "payload" | "trad";

function score(answers: Answers) {
  const S: Record<PlatformKey, { s: number; r: string[] }> = {
    wp: { s: 0, r: [] },
    strapi: { s: 0, r: [] },
    sanity: { s: 0, r: [] },
    contentful: { s: 0, r: [] },
    payload: { s: 0, r: [] },
    trad: { s: 0, r: [] },
  };
  const add = (k: PlatformKey, n: number, why?: string) => {
    S[k].s += n;
    if (why) S[k].r.push(why);
  };

  if (answers.current === "wp") {
    add("wp", 3, "it keeps the WordPress editor your team knows");
    add("trad", 1);
  }
  if (answers.editors === "marketing") {
    add("wp", 1);
    add("sanity", 1, "editors get a friendly, customizable studio");
    add("contentful", 1);
  }
  if (answers.editors === "mixed") add("sanity", 1, "it works well for editors and developers together");
  if (answers.editors === "devs") {
    add("payload", 2, "developers define everything in code");
    add("strapi", 1);
  }
  if (answers.channels === "web") add("trad", 2, "you only need a website");
  if (answers.channels === "webapp") {
    add("sanity", 1, "one API can serve both the website and the app");
    add("strapi", 1, "one API can serve both the website and the app");
    add("payload", 1);
  }
  if (answers.channels === "many") {
    add("contentful", 1, "it is built for many channels");
    add("sanity", 1);
    add("strapi", 1);
  }
  if (answers.size === "small") add("trad", 2, "your content volume is small");
  if (answers.size === "mid") add("sanity", 1);
  if (answers.size === "large") {
    add("contentful", 2, "it offers strong localization and governance for large content");
    add("sanity", 1);
  }
  if (answers.priority === "budget") {
    add("wp", 1, "it has low running costs");
    add("strapi", 1, "it is open source with no licence fees");
    add("trad", 1, "it is the lowest-cost option to run");
  }
  if (answers.priority === "ease") {
    add("sanity", 2, "it offers a very good editing experience");
    add("wp", 1);
  }
  if (answers.priority === "control") {
    add("strapi", 3, "it can be self-hosted, so you own your data");
    add("payload", 2, "it runs self-hosted alongside your app");
  }
  if (answers.priority === "scale") {
    add("contentful", 3, "it offers enterprise roles, environments and scale");
    add("sanity", 1);
  }
  if (answers.current === "custom" || answers.current === "none") add("payload", 1);

  const ranked = (Object.keys(S) as PlatformKey[])
    .filter((k) => S[k].s > 0)
    .sort((a, b) => S[b].s - S[a].s)
    .slice(0, 2);

  return ranked.map((k, i) => ({
    key: k,
    name: recommend.names[k],
    tag: i === 0 ? recommend.strongestTag : recommend.alsoTag,
    why: S[k].r.length
      ? "Because " + Array.from(new Set(S[k].r)).slice(0, 2).join(", and ") + "."
      : "A reasonable match for your answers.",
  }));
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

export function RecommendSection() {
  const [answers, setAnswers] = useState<Answers>(empty);

  const questions = recommend.questions;

  function pick(key: Key, value: string) {
    setAnswers((prev) => ({ ...prev, [key]: prev[key] === value ? null : value }));
  }

  const answeredCount = useMemo(() => Object.values(answers).filter(Boolean).length, [answers]);
  const ready = answeredCount === questions.length;

  const recs = useMemo(() => score(answers), [answers]);

  const query = useMemo(() => {
    const params = new URLSearchParams();
    (Object.keys(answers) as Key[]).forEach((key) => {
      const value = answers[key];
      if (value) params.set(key, value);
    });
    if (recs.length) params.set("suggested", recs[0].key);
    params.set("service", "headless-cms");
    return params.toString();
  }, [answers, recs]);

  const href = withQuery(recommend.cta.href, query);

  return (
    <Section id="recommend" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={recommend.intro} />

      <Reveal className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
        <div className="flex flex-col gap-3.5">
          {questions.map((question, i) => (
            <fieldset key={question.key} className="m-0 rounded-[22px] border border-sand-300 bg-white p-6">
              <legend className="mb-3.5 flex items-center gap-2.5 px-0 font-display text-lg font-bold">
                <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                  {i + 1}
                </span>
                {question.label}
              </legend>
              <div className="flex flex-wrap gap-2">
                {question.options.map((option) => (
                  <OptionButton key={option.value} active={answers[question.key] === option.value} onClick={() => pick(question.key, option.value)}>
                    {option.label}
                  </OptionButton>
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <aside aria-live="polite" className="flex flex-col gap-4 rounded-[28px] border border-brand-300 bg-white p-7 lg:sticky lg:top-28">
          <span className="font-mono text-[13px] text-brand-500">Initial suggestion</span>

          {recs.length === 0 && <p className="m-0 text-[15px] leading-relaxed text-muted">{recommend.emptyLabel}</p>}

          {recs.length > 0 && (
            <div className="flex flex-col gap-3">
              {recs.map((rec) => (
                <div key={rec.key} className="flex flex-col gap-1 rounded-[16px] border border-sand-200 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <b className="font-display text-[15px] text-brand-900">{rec.name}</b>
                    <span className="font-mono text-[10px] text-brand-500 uppercase">{rec.tag}</span>
                  </div>
                  <p className="m-0 text-[13.5px] leading-relaxed text-muted">{rec.why}</p>
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-col gap-2 text-[13px] text-muted">
            <span>
              {answeredCount} of {questions.length} answered
            </span>
            <div className="h-1.5 overflow-hidden rounded-full bg-sand-200">
              <div className="h-full rounded-full bg-brand-900 transition-[width] duration-300" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
            </div>
          </div>

          {ready && (
            <p className="m-0 text-[15px] leading-relaxed text-muted">That&rsquo;s everything. We&rsquo;ll confirm this during discovery.</p>
          )}

          <ButtonLink href={href} variant="primary" arrow className="justify-center">
            {recommend.cta.label}
          </ButtonLink>

          <button
            type="button"
            onClick={() => setAnswers(empty)}
            className="min-h-11 self-start cursor-pointer border-0 bg-transparent p-0 text-[14px] text-muted underline"
          >
            {recommend.resetLabel}
          </button>
        </aside>
      </Reveal>
    </Section>
  );
}
