import { BulletList } from "@/components/ui/lists";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { stages } from "@/content/ecommerce";

export function StagesSection() {
  return (
    <Section id="stages" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={stages.intro} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-6">
        {stages.items.map((stage, i) => (
          <Reveal
            key={stage.label}
            delay={i * 90}
            className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-7"
          >
            <span className="font-mono text-[13px] text-brand-500">
              {stage.number} · {stage.label}
            </span>
            <Heading variant="h5" as="h3">
              {stage.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{stage.who}</p>
            <BulletList items={stage.items} />
            <a href="#selector" className="mt-auto text-sm font-semibold text-brand-500 no-underline hover:underline">
              {stage.cta} →
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
