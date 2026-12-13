import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { types } from "@/content/web-development";

export function TypesSection() {
  return (
    <Section id="types" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={types.intro} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {types.items.map((type, i) => (
          <Reveal key={type.name} delay={(i % 4) * 70}>
            <Card>
              <span className="font-mono text-[13px] text-brand-500">{String(i + 1).padStart(2, "0")}</span>
              <Heading variant="h6" as="h3">
                {type.name}
              </Heading>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{type.desc}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
