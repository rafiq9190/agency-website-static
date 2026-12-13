import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { usecases } from "@/content/ai-automation";

export function UsecasesSection() {
  return (
    <Section id="usecases" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={usecases.intro} />
      <ol className="m-0 flex list-none flex-col gap-6 p-0">
        {usecases.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.team}
            delay={i * 60}
            className="grid items-center gap-4 border-t border-sand-300 pt-6 sm:grid-cols-[120px_1fr_32px_1fr]"
          >
            <span className="font-mono text-[12px] tracking-[0.08em] text-brand-500 uppercase">{item.team}</span>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{item.before}</p>
            <span aria-hidden="true" className="hidden text-center text-brand-400 sm:block">
              →
            </span>
            <p className="m-0 text-[15px] leading-relaxed font-semibold text-brand-900">{item.after}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
