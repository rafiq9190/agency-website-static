import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { Heading, headingText } from "@/components/ui/heading";
import { types } from "@/content/mvp";

export function TypesSection() {
  return (
    <Section id="types" tone="wash" containerClassName="grid gap-16 lg:grid-cols-[0.8fr_1.5fr] lg:items-start">
      <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28">
        <Eyebrow>{types.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{headingText({ title: types.intro.title })}</Heading>
      </Reveal>

      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5 p-0">
        {types.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={(i % 4) * 70} className="flex flex-col gap-1.5 rounded-[20px] border border-sand-200 bg-white p-6">
            <span className="font-display text-base font-bold text-brand-900">{item.title}</span>
            <span className="text-[14px] leading-snug text-muted">
              {item.text}
              {item.linkLabel && item.linkHref && (
                <>
                  {" "}
                  <a href={item.linkHref} className="font-semibold text-brand-900">
                    {item.linkLabel} →
                  </a>
                </>
              )}
            </span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
