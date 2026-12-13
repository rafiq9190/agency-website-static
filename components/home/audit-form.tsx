"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Field, SelectField } from "@/components/ui/form-field";
import type { audit } from "@/content/home";

type AuditFormContent = (typeof audit)["form"];

/**
 * Free-audit request form.
 * TODO: send the data somewhere (a Server Action, an API route or a form
 * service). Until then it only validates and shows the success message.
 */
export function AuditForm({ form }: { form: AuditFormContent }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // const data = Object.fromEntries(new FormData(event.currentTarget));
    setSent(true);
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={form.title}
      className="flex flex-col gap-4 rounded-3xl bg-white p-6 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.35)] sm:p-8"
    >
      <Heading variant="h5" as="h3">
        {form.title}
      </Heading>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        {form.fields.map((field) => (
          <Field key={field.name} {...field} />
        ))}
      </div>

      <SelectField name={form.need.name} label={form.need.label} options={form.need.options} />

      <Button type="submit" variant="accent" size="xl" pulse fullWidth arrow>
        {form.submit}
      </Button>

      <p role="status" className="m-0 text-center text-sm text-muted">
        {sent ? form.success : form.footnote}
      </p>
    </form>
  );
}
