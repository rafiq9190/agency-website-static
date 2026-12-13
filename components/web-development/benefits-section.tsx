import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { benefits } from "@/content/web-development";

export function BenefitsSection() {
  return (
    <Section id="benefits" tone="dark" containerClassName="grid gap-16 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
      <Reveal className="lg:sticky lg:top-28">
        <SectionIntro intro={benefits.intro} tone="dark" />
      </Reveal>
      <ol className="m-0 flex list-none flex-col p-0">
        {benefits.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 60}
            className="grid grid-cols-[48px_1fr] gap-4 border-t border-white/15 py-8 first:border-t-0 sm:grid-cols-[64px_1fr]"
          >
            <span className="pt-2 font-mono text-[13px] text-brand-300">{String(i + 1).padStart(2, "0")}</span>
            <div className="flex flex-col gap-2">
              <Heading variant="h5" as="h3" className="text-white">
                {item.title}
              </Heading>
              <p className="m-0 max-w-[620px] text-[17px] leading-relaxed text-brand-200">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
