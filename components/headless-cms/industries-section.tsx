import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { industries } from "@/content/headless-cms";

export function IndustriesSection() {
  return (
    <Section id="industries" containerClassName="grid gap-16 lg:grid-cols-[0.8fr_1.5fr] lg:items-start">
      <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28">
        <Eyebrow>{industries.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{industries.intro.title}</Heading>
      </Reveal>

      <ul className="m-0 flex list-none flex-col gap-0 p-0">
        {industries.items.map((item, i) => (
          <Reveal as="li" key={item.name} delay={i * 50} className="flex flex-col gap-1 border-t border-sand-200 py-5 first:border-t-0">
            <span className="font-display text-base font-bold text-brand-900">{item.name}</span>
            <span className="text-[15px] leading-relaxed text-muted">
              {item.linkLabel && item.linkHref ? (
                <>
                  {item.desc.split(item.linkLabel)[0]}
                  <a href={item.linkHref} className="font-semibold text-brand-900">
                    {item.linkLabel}
                  </a>
                  {item.desc.split(item.linkLabel)[1]}
                </>
              ) : (
                item.desc
              )}
            </span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
