import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow, Lead } from "@/components/ui/typography";
import { Heading, headingText } from "@/components/ui/heading";
import { business } from "@/content/mvp";

export function BusinessSection() {
  return (
    <Section id="business" containerClassName="grid gap-16 lg:grid-cols-[0.8fr_1.5fr] lg:items-start">
      <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28">
        <Eyebrow>{business.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{headingText({ title: business.intro.title })}</Heading>
        {business.intro.description && <Lead className="text-[17px]">{business.intro.description}</Lead>}
      </Reveal>

      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
        {business.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={(i % 3) * 70} className="flex flex-col gap-1.5 rounded-[20px] border border-sand-200 bg-white p-6">
            <span className="font-display text-base font-bold text-brand-900">{item.title}</span>
            <span className="text-[14px] leading-snug text-muted">{item.text}</span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
