import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow, Lead } from "@/components/ui/typography";
import { Heading, headingText } from "@/components/ui/heading";
import { industries } from "@/content/custom-software";

export function IndustriesSection() {
  return (
    <Section id="industries" tone="wash" containerClassName="grid gap-16 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
      <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28">
        <Eyebrow>{industries.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{headingText({ title: industries.intro.title })}</Heading>
        {industries.intro.description && <Lead className="text-[17px]">{industries.intro.description}</Lead>}
      </Reveal>

      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
        {industries.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.name}
            delay={(i % 4) * 70}
            className="flex flex-col gap-1.5 rounded-[20px] border border-sand-200 bg-white p-6"
          >
            <span className="font-display text-base font-bold text-brand-900">{item.name}</span>
            <span className="text-[14px] leading-snug text-muted">{item.desc}</span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
