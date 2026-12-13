import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { features } from "@/content/mobile-apps";

export function FeaturesSection() {
  return (
    <Section id="features" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={features.intro} />
      <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {features.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 40} className="flex flex-col gap-1.5">
            <b className="font-display text-base font-bold text-brand-900">{item.title}</b>
            <span className="text-[14px] leading-relaxed text-muted">{item.text}</span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
