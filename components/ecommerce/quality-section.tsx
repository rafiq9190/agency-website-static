import { CheckItem } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { quality } from "@/content/ecommerce";

export function QualitySection() {
  return (
    <Section id="quality" tone="dark" containerClassName="grid gap-16 lg:grid-cols-2 lg:items-center">
      <SectionIntro intro={quality.intro} tone="dark" />

      <Reveal
        aria-label="Pre-launch checklist"
        className="flex flex-col gap-4 rounded-[22px] border border-white/15 bg-white/[0.04] p-7"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-300 uppercase">{quality.checklistLabel}</span>
          <span className="font-mono text-[11px] text-success-300">{quality.checklistNote}</span>
        </div>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {quality.items.map((item) => (
            <CheckItem key={item} tone="dark">
              <span className="text-[15px] text-brand-100">{item}</span>
            </CheckItem>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
