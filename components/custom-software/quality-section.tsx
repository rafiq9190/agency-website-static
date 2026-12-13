import { CheckItem } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { quality } from "@/content/custom-software";

export function QualitySection() {
  return (
    <Section id="quality" containerClassName="grid gap-16 lg:grid-cols-2 lg:items-center">
      <SectionIntro intro={quality.intro} />

      <Reveal
        aria-label="Release checklist"
        className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-7"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{quality.checklistLabel}</span>
          <span className="font-mono text-[11px] text-success-700">{quality.checklistNote}</span>
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {quality.items.map((item) => (
            <CheckItem key={item}>
              <span className="text-[15px] text-muted">{item}</span>
            </CheckItem>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
