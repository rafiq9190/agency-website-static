import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { ecosystem } from "@/content/ai-automation";

function Bubble({ label, out }: { label: string; out?: boolean }) {
  return (
    <span
      className={
        out
          ? "rounded-full border border-brand-300 bg-white px-4 py-2 text-[14px] font-semibold text-brand-900"
          : "rounded-full border border-sand-300 bg-white px-4 py-2 text-[14px] font-semibold text-muted"
      }
    >
      {label}
    </span>
  );
}

export function EcosystemSection() {
  return (
    <Section id="ecosystem" tone="wash" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={ecosystem.intro} />

      <Reveal
        role="img"
        aria-label="Diagram: website forms, email, chat and phone notes feed into one automation layer with triggers, rules, AI, approvals and logs, which updates the CRM, calendar, accounting, helpdesk, team chat and reports"
        className="flex flex-col items-center gap-5"
      >
        <div className="flex flex-wrap justify-center gap-3">
          {ecosystem.inputs.map((input) => (
            <Bubble key={input} label={input} />
          ))}
        </div>

        <div className="h-8 w-px bg-sand-300" aria-hidden="true" />

        <div className="flex flex-wrap items-center justify-center gap-3 rounded-[22px] border-[1.5px] border-brand-900 bg-brand-900 px-6 py-4 text-white">
          <span className="font-display text-base font-bold">Automation layer</span>
          {ecosystem.layerParts.map((part) => (
            <span
              key={part}
              className={part === "AI" ? "rounded-full bg-gold-400 px-3 py-1 text-[12px] font-semibold text-brand-900" : "rounded-full bg-white/15 px-3 py-1 text-[12px] font-semibold"}
            >
              {part}
            </span>
          ))}
        </div>

        <div className="h-8 w-px bg-sand-300" aria-hidden="true" />

        <div className="flex flex-wrap justify-center gap-3">
          {ecosystem.outputs.map((output) => (
            <Bubble key={output} label={output} out />
          ))}
        </div>
      </Reveal>

      <p className="m-0 text-[15px] text-muted">{ecosystem.note}</p>
    </Section>
  );
}
