"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Field, SelectField } from "@/components/ui/form-field";
import type { audit } from "@/content/home";
import { cn } from "@/lib/cn";

type AuditFormContent = (typeof audit)["form"];

const SERVICE_LABELS: Record<string, string> = {
  "web-development": "Web Development",
  ecommerce: "E-commerce",
  "custom-software": "Custom Software",
  "mobile-apps": "Mobile App Development",
  mvp: "MVP Development",
  "ai-automation": "AI & Automation",
  "headless-cms": "Headless CMS",
  "headless-cms-agency": "Headless CMS (Agency Partnership)",
  seo: "SEO & Digital Growth",
};

/**
 * Free-audit request form, submitted to /api/contact.
 * Used in the home page's audit section and in the slide-out audit drawer.
 */
export function AuditForm({
  form,
  showTitle = true,
  className,
  onSuccess,
}: {
  form: AuditFormContent;
  /** Hide the form's own heading when its container already has one. */
  showTitle?: boolean;
  className?: string;
  /**
   * Called after a successful send. When given, the container shows the
   * confirmation (e.g. the drawer closes and shows a notice) instead of the form.
   */
  onSuccess?: () => void;
}) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const searchParams = useSearchParams();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    // Keep a reference: React clears event.currentTarget once we await below.
    const formElement = event.currentTarget;
    const data = new FormData(formElement);
    const name = String(data.get("name") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const need = String(data.get(form.need.name) ?? "").trim();

    const serviceSlug = searchParams.get("service");
    const contextEntries = Array.from(searchParams.entries()).filter(([key]) => key !== "service");
    const contextParts = [
      serviceSlug ? `Service: ${SERVICE_LABELS[serviceSlug] ?? serviceSlug}` : null,
      ...contextEntries.map(([key, value]) => `${key}: ${value}`),
    ].filter(Boolean);

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "audit",
          name,
          business,
          website: website || undefined,
          phone,
          need,
          context: contextParts.length ? contextParts.join(", ") : undefined,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      // Clear every field so the form is empty next time it's seen.
      formElement.reset();
      if (onSuccess) onSuccess();
      else setSent(true);
    } catch {
      setError("Something went wrong sending your request. Please try again, or email us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      aria-label={form.title}
      className={cn(
        "flex flex-col gap-4 rounded-3xl bg-white p-6 text-brand-900 shadow-[0_30px_80px_rgb(0_0_0/0.35)] sm:p-8",
        className,
      )}
    >
      {showTitle && (
        <Heading variant="h5" as="h3">
          {form.title}
        </Heading>
      )}

      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-3.5">
        {form.fields.map((field) => (
          <Field key={field.name} {...field} />
        ))}
      </div>

      <SelectField name={form.need.name} label={form.need.label} options={form.need.options} />

      {error && <p className="m-0 rounded-xl bg-red-50 px-4 py-3 text-center text-sm text-red-700">{error}</p>}

      <Button type="submit" variant="accent" size="xl" pulse fullWidth arrow disabled={submitting}>
        {submitting ? "Sending..." : form.submit}
      </Button>

      <p role="status" className="m-0 text-center text-sm text-muted">
        {sent ? form.success : form.footnote}
      </p>
    </form>
  );
}
