import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { process } from "@/content/business-solutions";

export function ProcessSection() {
  return (
    <Section id="process" tone="wash" containerClassName="flex flex-col gap-14">
      <SectionIntro intro={process.intro} />

      <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {process.steps.map((step) => (
          <Reveal as="li" key={step.n} className="flex flex-col gap-3 rounded-[20px] border border-sand-300 bg-white p-6">
            <span className="font-mono text-[12px] font-bold text-brand-500">{step.n}</span>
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
