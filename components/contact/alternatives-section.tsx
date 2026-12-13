import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { alternatives } from "@/content/contact";

export function AlternativesSection() {
  return (
    <Section id="alternatives" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={alternatives.intro} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {alternatives.items.map((item) => {
          const Tag = item.href ? "a" : "div";
          return (
            <Reveal
              key={item.title}
              as={Tag}
              {...(item.href ? { href: item.href } : {})}
              className="flex flex-col gap-2.5 rounded-[20px] border border-sand-300 bg-white p-6 no-underline"
            >
              <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-900">
                {item.icon}
              </span>
              <Heading variant="h6" as="h3">
                {item.title}
              </Heading>
              <p className="m-0 text-[14px] leading-relaxed text-muted">{item.text}</p>
              <span className="mt-1 font-mono text-[13px] text-brand-700">{item.value}</span>
            </Reveal>
          );
        })}
      </div>

      <p className="m-0 text-[14px] text-muted">{alternatives.note}</p>
    </Section>
  );
}
