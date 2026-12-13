"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/form-field";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading, headingText } from "@/components/ui/heading";
import { Eyebrow, Lead } from "@/components/ui/typography";
import { start } from "@/content/business-solutions";

const checkClass =
  "flex items-center gap-2 rounded-xl border-[1.5px] border-sand-300 bg-cream px-3.5 py-2.5 text-[14px] text-brand-900 has-[:checked]:border-brand-900 has-[:checked]:bg-brand-100";

function StartForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setName(String(data.get("name") ?? ""));
    setSent(true);
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-3xl bg-white p-8 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.12)]">
        <span className="flex size-14 items-center justify-center rounded-full bg-gold-400/25">
          <Icon name="check" size={26} strokeWidth={2.4} className="text-brand-900" />
        </span>
        <Heading variant="h4" as="h3">
          Thanks{name ? `, ${name}` : ""}. We&rsquo;ve got it.
        </Heading>
        <p className="m-0 text-[17px] leading-relaxed text-muted">{start.form.successDescription}</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          {start.form.resetLabel}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={start.form.title}
      className="flex flex-col gap-5 rounded-3xl bg-white p-6 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.12)] sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <Heading variant="h5" as="h3">
          {start.form.title}
        </Heading>
        <span className="font-mono text-[11px] text-muted">* required</span>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        {start.form.fields.map((field) => (
          <Field key={field.name} {...field} />
        ))}
      </div>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-0.5 p-0 text-sm font-semibold text-brand-900">{start.form.needLabel} *</legend>
        <div className="flex flex-wrap gap-2.5">
          {start.form.needOptions.map((option) => (
            <label key={option} className={checkClass}>
              <input type="radio" name="need" value={option} required className="accent-brand-900" />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-1.5 text-sm font-semibold text-brand-900">
        {start.form.descLabel}
        <textarea
          name="desc"
          placeholder={start.form.descPlaceholder}
          rows={3}
          className="box-border min-h-24 w-full resize-y rounded-xl border-[1.5px] border-sand-300 bg-cream px-3.5 py-2.5 font-[inherit] text-base font-normal text-brand-900 focus:border-brand-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand-400"
        />
      </label>

      <Button type="submit" variant="accent" size="xl" pulse fullWidth arrow>
        {start.form.submit}
      </Button>

      <p className="m-0 text-center text-sm text-muted">{start.form.footnote}</p>
    </form>
  );
}

export function StartSection() {
  return (
    <Section id="start" tone="wash" containerClassName="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <Reveal className="flex flex-col gap-6">
        <Eyebrow>{start.eyebrow}</Eyebrow>
        <Heading variant="h1" as="h2">
          {headingText({ title: start.title, accent: start.titleAccent })}
        </Heading>
        <Lead>{start.description}</Lead>
        <ol className="m-0 flex list-none flex-col gap-3.5 p-0 text-[16px] text-brand-900">
          {start.steps.map((step, i) => (
            <li key={step} className="flex gap-3.5">
              <span className="pt-0.5 font-mono text-[12px] text-brand-500">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={100}>
        <StartForm />
      </Reveal>
    </Section>
  );
}
