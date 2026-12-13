import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { process } from "@/content/ai-automation";

export function ProcessSection() {
  return (
    <Section id="process" tone="wash" containerClassName="flex flex-col gap-14">
      <SectionIntro intro={process.intro} />
      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-7 border-t border-sand-300 p-0 pt-8">
        {process.steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 60} className="flex flex-col gap-3">
            <span className="font-mono text-[13px] text-brand-500">{String(i + 1).padStart(2, "0")}</span>
            <Heading variant="h6" as="h3">
              {step.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
