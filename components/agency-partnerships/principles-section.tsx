import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading, headingText } from "@/components/ui/heading";
import { Eyebrow, Lead } from "@/components/ui/typography";
import { principles } from "@/content/agency-partnerships";

export function PrinciplesSection() {
  const { intro } = principles;

  return (
    <Section id="principles" tone="dark" containerClassName="grid gap-16 lg:grid-cols-[0.85fr_1.5fr] lg:items-start">
      <Reveal className="flex flex-col gap-5 lg:sticky lg:top-28">
        <Eyebrow tone="dark">{intro.eyebrow}</Eyebrow>
        <Heading variant="h2" className="text-white">
          {headingText({ title: intro.title })}
        </Heading>
        <Lead tone="dark" className="text-[17px]">
          {intro.description}
        </Lead>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-2">
        {principles.items.map((item) => (
          <Reveal key={item.n} className="flex flex-col gap-2.5 rounded-[20px] border border-brand-700 bg-brand-800 p-6">
            <span className="font-mono text-[12px] font-bold text-gold-400">{item.n}</span>
            <Heading variant="h6" as="h3" className="text-white">
              {item.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-brand-200">{item.text}</p>
            <span className="mt-auto text-[12px] text-brand-300">{item.doc}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
