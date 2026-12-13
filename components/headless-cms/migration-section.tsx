import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { migration } from "@/content/headless-cms";

export function MigrationSection() {
  return (
    <Section id="migration" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={migration.intro} />

      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 p-0">
        {migration.steps.map((step, i) => (
          <Reveal as="li" key={step.number} delay={i * 50} className="flex flex-col gap-2 rounded-[18px] border border-sand-200 bg-white p-6">
            <span className="font-mono text-[13px] text-brand-500">{step.number}</span>
            <span className="font-display text-base font-bold text-brand-900">{step.title}</span>
            <p className="m-0 text-[14px] leading-relaxed text-muted">{step.text}</p>
            <span className="mt-1 self-start rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-semibold text-brand-900">{step.safeguard}</span>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
