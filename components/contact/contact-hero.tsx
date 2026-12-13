"use client";

import { useMemo, useState, type FormEvent } from "react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Field } from "@/components/ui/form-field";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Heading, headingText } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/typography";
import {
  audiences,
  budgetQuestion,
  contactHero,
  descriptionField,
  detailsStep,
  doneState,
  serviceGroups,
  serviceQuestions,
  simpleForm,
  stageQuestions,
  startQuestion,
  unsureOption,
  wizardSteps,
  type Choice,
} from "@/content/contact";
import { cn } from "@/lib/cn";

type WizardState = {
  audience: string | null;
  stage: string | null;
  services: string[];
  unsure: boolean;
  serviceAnswers: Record<string, string>;
  description: string;
  budget: string | null;
  start: string | null;
  name: string;
  email: string;
  org: string;
  website: string;
  consent: boolean;
};

const empty: WizardState = {
  audience: null,
  stage: null,
  services: [],
  unsure: false,
  serviceAnswers: {},
  description: "",
  budget: null,
  start: null,
  name: "",
  email: "",
  org: "",
  website: "",
  consent: false,
};

function OptionCard({ active, onClick, title, desc, icon }: { active: boolean; onClick: () => void; title: string; desc: string; icon?: string }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "flex flex-col items-start gap-1.5 rounded-[18px] border-[1.5px] p-4 text-left transition-colors duration-200",
        active ? "border-brand-900 bg-brand-100" : "border-sand-300 bg-cream hover:border-brand-400",
      )}
    >
      {icon && <span aria-hidden="true" className="text-lg text-brand-500">{icon}</span>}
      <span className="font-display text-[15px] font-bold text-brand-900">{title}</span>
      <span className="text-[13px] leading-snug text-muted">{desc}</span>
    </button>
  );
}

function Choices({ choice, value, onPick }: { choice: Choice; value: string | null; onPick: (value: string) => void }) {
  return (
    <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
      <legend className="mb-0.5 p-0 text-sm font-semibold text-brand-900">{choice.label}</legend>
      <div className="flex flex-wrap gap-2">
        {choice.options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onPick(option.value)}
            className={cn(
              "min-h-10 rounded-full border px-4 text-[14px] transition-colors duration-200",
              value === option.value
                ? "border-brand-900 bg-brand-900 font-semibold text-white"
                : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function StepHeader({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-2" role="list" aria-label="Inquiry steps">
      {wizardSteps.map((s, i) => (
        <div key={s.n} role="listitem" className="flex items-center gap-2">
          <span
            className={cn(
              "flex size-7 items-center justify-center rounded-full font-mono text-[11px]",
              i === step ? "bg-brand-900 text-white" : i < step ? "bg-brand-400 text-white" : "border border-sand-300 text-muted",
            )}
          >
            {i < step ? <Icon name="check" size={13} strokeWidth={3} /> : s.n}
          </span>
          {i < wizardSteps.length - 1 && <span aria-hidden="true" className="h-px w-5 bg-sand-300" />}
        </div>
      ))}
    </div>
  );
}

function GuidedWizard() {
  const [step, setStep] = useState(0);
  const [state, setState] = useState<WizardState>(empty);
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof WizardState>(key: K, value: WizardState[K]) {
    setState((prev) => ({ ...prev, [key]: value }));
  }

  function toggleService(id: string) {
    setState((prev) => ({
      ...prev,
      unsure: false,
      services: prev.services.includes(id) ? prev.services.filter((s) => s !== id) : [...prev.services, id],
    }));
  }

  const canAdvance = useMemo(() => {
    if (step === 0) return Boolean(state.audience);
    if (step === 1) return state.unsure || state.services.length > 0;
    if (step === 4) return Boolean(state.name && state.email && state.consent);
    return true;
  }, [step, state]);

  function next() {
    if (step < wizardSteps.length - 1) setStep(step + 1);
  }
  function back() {
    if (step > 0) setStep(step - 1);
  }

  const serviceNameById = useMemo(() => {
    const map = new Map<string, string>();
    serviceGroups.forEach((group) => group.items.forEach((item) => map.set(item.id, item.name)));
    return map;
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canAdvance || submitting) return;

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "guided",
          name,
          email,
          org: String(data.get("org") ?? "") || undefined,
          website: String(data.get("website") ?? "") || undefined,
          audience: audiences.find((a) => a.id === state.audience)?.name,
          stage: state.stage ?? undefined,
          services: state.unsure ? undefined : state.services.map((id) => serviceNameById.get(id) ?? id),
          unsure: state.unsure,
          description: state.description || undefined,
          budget: budgetQuestion.options.find((o) => o.value === state.budget)?.label,
          start: startQuestion.options.find((o) => o.value === state.start)?.label,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setState((prev) => ({ ...prev, name, email }));
      setSent(true);
    } catch {
      setError("Something went wrong sending your inquiry. Please try again, or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-3xl bg-white p-8 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.12)]">
        <span className="flex size-14 items-center justify-center rounded-full bg-gold-400/25">
          <Icon name="check" size={26} strokeWidth={2.4} className="text-brand-900" />
        </span>
        <Heading variant="h4" as="h3">
          Thanks{state.name ? `, ${state.name}` : ""}. We&rsquo;ve got it.
        </Heading>
        <p className="m-0 text-[17px] leading-relaxed text-muted">{doneState.textTemplate}</p>
        <Button
          variant="outline"
          onClick={() => {
            setState(empty);
            setStep(0);
            setSent(false);
          }}
        >
          {doneState.restartLabel}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label="Guided inquiry"
      className="flex flex-col gap-6 rounded-3xl bg-white p-6 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.12)] sm:p-8"
    >
      <div className="flex items-center justify-between gap-3">
        <StepHeader step={step} />
        <span className="font-mono text-[11px] text-muted">
          Step {step + 1} of {wizardSteps.length}
        </span>
      </div>

      {step === 0 && (
        <div className="flex flex-col gap-5">
          <fieldset className="m-0 flex flex-col gap-2.5 border-0 p-0">
            <legend className="mb-0.5 p-0 text-sm font-semibold text-brand-900">Who are you?</legend>
            <div className="grid gap-2.5 sm:grid-cols-3">
              {audiences.map((a) => (
                <OptionCard key={a.id} active={state.audience === a.id} onClick={() => set("audience", a.id)} title={a.name} desc={a.desc} icon={a.icon} />
              ))}
            </div>
          </fieldset>
          {state.audience && <Choices choice={stageQuestions[state.audience]} value={state.stage} onPick={(v) => set("stage", v)} />}
        </div>
      )}

      {step === 1 && (
        <fieldset className="m-0 flex flex-col gap-4 border-0 p-0">
          <legend className="mb-0.5 p-0 text-sm font-semibold text-brand-900">What do you need help with?</legend>
          {serviceGroups.map((group) => (
            <div key={group.name} className="flex flex-col gap-2">
              <span className="font-mono text-[11px] tracking-[0.06em] text-brand-500 uppercase">{group.name}</span>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={state.services.includes(item.id)}
                    onClick={() => toggleService(item.id)}
                    className={cn(
                      "min-h-10 rounded-full border px-4 text-[14px] transition-colors duration-200",
                      state.services.includes(item.id)
                        ? "border-brand-900 bg-brand-900 font-semibold text-white"
                        : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
                    )}
                  >
                    {state.services.includes(item.id) ? `✓ ${item.name}` : item.name}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button
            type="button"
            aria-pressed={state.unsure}
            onClick={() => setState((prev) => ({ ...prev, unsure: !prev.unsure, services: [] }))}
            className={cn(
              "flex min-h-10 w-fit items-center gap-2 rounded-full border px-4 text-[14px] transition-colors duration-200",
              state.unsure ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 text-muted hover:border-brand-900 hover:text-brand-900",
            )}
          >
            {unsureOption.name}
          </button>
        </fieldset>
      )}

      {step === 2 && (
        <div className="flex flex-col gap-5">
          {state.services.length === 0 && (
            <p className="m-0 text-[15px] text-muted">No specific service selected yet &mdash; that&rsquo;s fine, just tell us a bit about the project.</p>
          )}
          {state.services.map((id) => {
            const q = serviceQuestions[id];
            if (!q) return null;
            return (
              <div key={id} className="flex flex-col gap-2">
                <span className="text-[13px] font-semibold text-brand-500">{serviceNameById.get(id)}</span>
                <Choices
                  choice={q}
                  value={state.serviceAnswers[id] ?? null}
                  onPick={(v) => set("serviceAnswers", { ...state.serviceAnswers, [id]: v })}
                />
              </div>
            );
          })}
          <label className="flex flex-col gap-1.5 text-sm font-semibold text-brand-900">
            {descriptionField.label} <span className="font-normal text-muted">{descriptionField.optionalNote}</span>
            <textarea
              value={state.description}
              onChange={(e) => set("description", e.target.value.slice(0, descriptionField.max))}
              placeholder={descriptionField.placeholder}
              rows={3}
              className="box-border min-h-24 w-full resize-y rounded-xl border-[1.5px] border-sand-300 bg-cream px-3.5 py-2.5 font-[inherit] text-base font-normal text-brand-900 focus:border-brand-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand-400"
            />
            <span className="text-right text-[12px] font-normal text-muted">
              {state.description.length}/{descriptionField.max}
            </span>
          </label>
          <p className="m-0 text-[13px] text-muted">{descriptionField.hint}</p>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-col gap-5">
          <Choices choice={budgetQuestion} value={state.budget} onPick={(v) => set("budget", v)} />
          <Choices choice={startQuestion} value={state.start} onPick={(v) => set("start", v)} />
        </div>
      )}

      {step === 4 && (
        <div className="flex flex-col gap-5">
          <Heading variant="h5" as="h3">
            {detailsStep.title}
          </Heading>
          <div
            className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5"
            onBlurCapture={(e) => {
              const target = e.target as HTMLInputElement;
              if (target.name === "name") set("name", target.value);
              if (target.name === "email") set("email", target.value);
            }}
          >
            {detailsStep.fields.map((field) => (
              <Field
                key={field.name}
                name={field.name}
                label={field.label}
                required={field.required}
                autoComplete={field.autoComplete}
                type={field.name === "email" ? "email" : field.name === "website" ? "url" : "text"}
              />
            ))}
          </div>

          <div className="flex flex-col gap-2 rounded-[16px] border border-sand-300 bg-cream p-4">
            <span className="text-[13px] font-semibold text-brand-500">{detailsStep.summaryLabel}</span>
            <dl className="m-0 grid grid-cols-[120px_1fr] gap-x-3.5 gap-y-1.5 text-[14px]">
              <dt className="text-muted">Who</dt>
              <dd className="m-0 text-brand-900">{audiences.find((a) => a.id === state.audience)?.name ?? "—"}</dd>
              <dt className="text-muted">Services</dt>
              <dd className="m-0 text-brand-900">
                {state.unsure ? unsureOption.name : state.services.map((id) => serviceNameById.get(id)).join(", ") || "—"}
              </dd>
              <dt className="text-muted">Budget</dt>
              <dd className="m-0 text-brand-900">{budgetQuestion.options.find((o) => o.value === state.budget)?.label ?? "—"}</dd>
              <dt className="text-muted">Start</dt>
              <dd className="m-0 text-brand-900">{startQuestion.options.find((o) => o.value === state.start)?.label ?? "—"}</dd>
            </dl>
            <span className="text-[12px] text-muted">{detailsStep.summaryNote}</span>
          </div>

          <label className="flex items-start gap-2.5 text-[14px] text-brand-900">
            <input
              type="checkbox"
              required
              checked={state.consent}
              onChange={(e) => set("consent", e.target.checked)}
              className="mt-0.5 accent-brand-900"
            />
            {detailsStep.consentLabel}
          </label>
        </div>
      )}

      {error && <p className="m-0 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{error}</p>}

      <div className="flex items-center justify-between gap-3">
        <Button type="button" variant="outline" onClick={back} className={step === 0 ? "invisible" : undefined}>
          Back
        </Button>
        {step < wizardSteps.length - 1 ? (
          <Button type="button" variant="accent" onClick={next} disabled={!canAdvance} arrow>
            Continue
          </Button>
        ) : (
          <Button type="submit" variant="accent" pulse disabled={!canAdvance || submitting} arrow>
            {submitting ? "Sending..." : detailsStep.submit}
          </Button>
        )}
      </div>
    </form>
  );
}

function SimpleForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    const data = new FormData(event.currentTarget);
    const submittedName = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "simple", name: submittedName, email, message }),
      });
      if (!res.ok) throw new Error("Request failed");
      setName(submittedName);
      setSent(true);
    } catch {
      setError("Something went wrong sending your message. Please try again, or email us directly.");
    } finally {
      setSubmitting(false);
    }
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
        <p className="m-0 text-[17px] leading-relaxed text-muted">{doneState.textTemplate}</p>
        <Button variant="outline" onClick={() => setSent(false)}>
          {doneState.restartLabel}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={simpleForm.title}
      className="flex flex-col gap-5 rounded-3xl bg-white p-6 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.12)] sm:p-8"
    >
      <div className="flex flex-col gap-1.5">
        <Heading variant="h5" as="h3">
          {simpleForm.title}
        </Heading>
        <p className="m-0 text-[15px] text-muted">{simpleForm.description}</p>
      </div>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        {simpleForm.fields.map((field) => (
          <Field key={field.name} {...field} type={field.name === "email" ? "email" : "text"} />
        ))}
      </div>
      <label className="flex flex-col gap-1.5 text-sm font-semibold text-brand-900">
        {simpleForm.messageLabel}
        <textarea
          name="message"
          required
          placeholder={simpleForm.messagePlaceholder}
          rows={4}
          className="box-border min-h-28 w-full resize-y rounded-xl border-[1.5px] border-sand-300 bg-cream px-3.5 py-2.5 font-[inherit] text-base font-normal text-brand-900 focus:border-brand-400 focus:outline-2 focus:outline-offset-1 focus:outline-brand-400"
        />
      </label>
      {error && <p className="m-0 rounded-xl bg-red-50 px-4 py-3 text-[14px] text-red-700">{error}</p>}
      <Button type="submit" variant="accent" size="xl" pulse fullWidth arrow disabled={submitting}>
        {submitting ? "Sending..." : simpleForm.submit}
      </Button>
    </form>
  );
}

function InquiryCard() {
  const [mode, setMode] = useState<"guided" | "simple">("guided");

  return (
    <div className="flex flex-col gap-3">
      {mode === "guided" ? <GuidedWizard /> : <SimpleForm />}
      <button
        type="button"
        onClick={() => setMode(mode === "guided" ? "simple" : "guided")}
        className="min-h-11 self-center cursor-pointer border-0 bg-transparent p-0 text-[14px] text-muted underline"
      >
        {mode === "guided" ? contactHero.simpleToggleLabel : contactHero.guidedToggleLabel}
      </button>
    </div>
  );
}

export function ContactHero() {
  return (
    <section id="top" className="bg-cream pt-10 pb-20 text-brand-900 md:pb-[120px]">
      <Container className="flex flex-col gap-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />

        <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="relative flex flex-col gap-6 lg:sticky lg:top-28">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/illustrations/contact-hero.svg"
              alt=""
              width={640}
              height={480}
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-10 -z-10 hidden w-64 opacity-25 md:block"
            />
            <Eyebrow>{contactHero.eyebrow}</Eyebrow>
            <Heading variant="display" className="max-w-[480px]">
              {headingText({ title: contactHero.title, accent: contactHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[460px] text-[18px] leading-relaxed text-muted">{contactHero.description}</p>
            <div className="flex flex-col gap-3">
              <span className="text-[13px] font-semibold tracking-[0.06em] text-brand-500 uppercase">{contactHero.nextLabel}</span>
              <ol className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] text-brand-900">
                {contactHero.nextSteps.map((item, i) => (
                  <li key={item} className="flex gap-3">
                    <span className="pt-0.5 font-mono text-[12px] text-brand-500">{String(i + 1).padStart(2, "0")}</span>
                    {item}
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <InquiryCard />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
