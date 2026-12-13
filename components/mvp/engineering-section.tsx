import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { engineering } from "@/content/mvp";

export function EngineeringSection() {
  return (
    <Section id="engineering" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={engineering.intro} tone="dark" />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {engineering.columns.map((col, i) => (
          <Reveal key={col.label} delay={i * 80} className="flex flex-col gap-3.5 rounded-[22px] border border-white/15 p-7">
            <span className="font-mono text-[13px] text-brand-200">Layer</span>
            <Heading variant="h5" as="h3" className="text-white">
              {col.label}
            </Heading>
            <BulletList items={col.items} tone="dark" />
          </Reveal>
        ))}
      </div>

      <p className="m-0 text-[14px] text-brand-200/70">{engineering.note}</p>
    </Section>
  );
}
