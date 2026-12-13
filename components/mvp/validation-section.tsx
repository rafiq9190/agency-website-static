import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { validation } from "@/content/mvp";
import { cn } from "@/lib/cn";

export function ValidationSection() {
  return (
    <Section id="validation" tone="wash" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={validation.intro} />

      <Reveal
        role="img"
        aria-label="An experiment ladder from cheapest to most effort: customer interviews, landing page test, clickable prototype, concierge or manual pilot, and MVP; each step answers a different question"
        className="grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4"
      >
        {validation.ladder.map((step) => (
          <div
            key={step.number}
            className={cn(
              "flex flex-col gap-2 rounded-[20px] border p-5",
              step.top ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white",
            )}
          >
            <span className={cn("font-mono text-[12px]", step.top ? "text-brand-200" : "text-brand-500")}>{step.number}</span>
            <b className="font-display text-base font-bold">{step.title}</b>
            <span className={cn("text-[13px] leading-snug", step.top ? "text-brand-100" : "text-muted")}>{step.text}</span>
          </div>
        ))}
      </Reveal>

      <Reveal aria-label="Validation cycle" className="flex flex-wrap items-center justify-center gap-2.5 border-t border-sand-300 pt-7 text-[14px] font-semibold text-brand-900">
        {validation.cycle.map((step, i) => (
          <span key={step} className="flex items-center gap-2.5">
            <span className="rounded-full bg-white px-3.5 py-1.5">{step}</span>
            {i < validation.cycle.length - 1 && <span aria-hidden="true" className="text-brand-400">→</span>}
          </span>
        ))}
        <span aria-hidden="true" className="text-brand-400">↺</span>
      </Reveal>
    </Section>
  );
}
