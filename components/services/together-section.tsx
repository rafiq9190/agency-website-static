import { Card, CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { together } from "@/content/services";

export function TogetherSection() {
  return (
    <Section id="together" tone="wash" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={together.intro} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {together.steps.map((step, i) => (
          <Reveal key={step.title} delay={i * 80}>
            <Card>
              <CardTag>{String(i + 1).padStart(2, "0")}</CardTag>
              <Heading variant="h5" as="h3">
                {step.title}
              </Heading>
              <p className="m-0 text-base leading-relaxed text-muted">{step.text}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
