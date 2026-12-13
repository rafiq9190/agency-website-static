"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field, SelectField } from "@/components/ui/form-field";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading, headingText } from "@/components/ui/heading";
import { Eyebrow, Lead } from "@/components/ui/typography";
import { partner } from "@/content/agency-partnerships";

const fieldLabelClass = "flex flex-col gap-1.5 text-sm font-semibold text-brand-900";
const checkClass = "flex items-center gap-2 rounded-xl border-[1.5px] border-sand-300 bg-cream px-3.5 py-2.5 text-[14px] text-brand-900 has-[:checked]:border-brand-900 has-[:checked]:bg-brand-100";

function PartnerForm() {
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
          Thanks{name ? `, ${name}` : ""}. Let&rsquo;s talk.
        </Heading>
        <p className="m-0 text-[17px] leading-relaxed text-muted">{partner.form.successDescription}</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          {partner.form.resetLabel}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={partner.form.title}
      className="flex flex-col gap-5 rounded-3xl bg-white p-6 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.12)] sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <Heading variant="h5" as="h3">
          {partner.form.title}
        </Heading>
        <span className="font-mono text-[11px] text-muted">* required</span>
      </div>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        {partner.form.fields.map((field) => (
          <Field key={field.name} {...field} />
        ))}
      </div>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-0.5 p-0 text-sm font-semibold text-brand-900">{partner.form.modelLabel} *</legend>
        <div className="flex flex-wrap gap-2.5">
          {partner.form.modelOptions.map((option) => (
            <label key={option} className={checkClass}>
              <input type="radio" name="model" value={option} required className="accent-brand-900" />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
        <legend className="mb-0.5 p-0 text-sm font-semibold text-brand-900">{partner.form.stackLabel}</legend>
        <div className="flex flex-wrap gap-2.5">
          {partner.form.stackOptions.map((option) => (
            <label key={option} className={checkClass}>
              <input type="checkbox" name="stack" value={option} className="accent-brand-900" />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <SelectField name="timeline" label={partner.form.timelineLabel} options={partner.form.timelineOptions} />

      <label className={fieldLabelClass}>
        {partner.form.descLabel}
        <textarea
          name="desc"
          placeholder={partner.form.descPlaceholder}
          rows={3}
          className="box-border min-h-24 w-full resize-y rounded-xl border-[1.5px] border-sand-300 bg-cream px-3.5 py-2.5 font-[inherit] text-base font-normal text-brand-900 focus:border-brand-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand-400"
        />
      </label>

      <Button type="submit" variant="accent" size="xl" pulse fullWidth arrow>
        {partner.form.submit}
      </Button>

      <p className="m-0 text-center text-sm text-muted">{partner.form.footnote}</p>
    </form>
  );
}

export function PartnerSection() {
  return (
    <Section id="partner" tone="wash" containerClassName="grid gap-16 lg:grid-cols-[1fr_1.1fr] lg:items-start">
      <Reveal className="flex flex-col gap-6">
        <Eyebrow>{partner.eyebrow}</Eyebrow>
        <Heading variant="h1" as="h2">
          {headingText({ title: partner.title, accent: partner.titleAccent })}
        </Heading>
        <Lead>{partner.description}</Lead>
        <ol className="m-0 flex list-none flex-col gap-3.5 p-0 text-[16px] text-brand-900">
          {partner.steps.map((step, i) => (
            <li key={step} className="flex gap-3.5">
              <span className="pt-0.5 font-mono text-[12px] text-brand-500">{String(i + 1).padStart(2, "0")}</span>
              {step}
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={100}>
        <PartnerForm />
      </Reveal>
    </Section>
  );
}
