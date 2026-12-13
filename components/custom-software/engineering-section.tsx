import { BulletList, Chip } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { engineering } from "@/content/custom-software";

export function EngineeringSection() {
  return (
    <Section id="engineering" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={engineering.intro} tone="dark" />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5">
        {engineering.categories.map((category, i) => (
          <Reveal
            key={category.name}
            delay={i * 80}
            className="flex flex-col gap-3.5 rounded-[22px] border border-white/15 p-7"
          >
            <span className="font-mono text-[13px] text-brand-200">Layer</span>
            <Heading variant="h5" as="h3" className="text-white">
              {category.name}
            </Heading>
            <BulletList items={category.items} tone="dark" />
          </Reveal>
        ))}
      </div>

      <Reveal className="flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-7">
        <span className="mr-1.5 text-[15px] text-brand-200">{engineering.everyBuildLabel}</span>
        {engineering.everyBuild.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </Reveal>
    </Section>
  );
}
