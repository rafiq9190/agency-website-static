import { Reveal } from "@/components/ui/reveal";
import { Chip } from "@/components/ui/lists";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { process } from "@/content/agency-partnerships";

export function ProcessSection() {
  return (
    <Section id="process" containerClassName="flex flex-col gap-14">
      <SectionIntro intro={process.intro} />

      <ol className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-5">
        {process.steps.map((step) => (
          <Reveal as="li" key={step.n} className="flex flex-col gap-3 rounded-[20px] border border-sand-300 bg-white p-6">
            <span className="font-mono text-[12px] font-bold text-brand-500">{step.n}</span>
            <Heading variant="h6" as="h3">
              {step.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{step.text}</p>
            <p className="m-0 mt-auto text-[13px] font-semibold text-brand-900">{step.gets}</p>
          </Reveal>
        ))}
      </ol>

      <Reveal className="flex flex-wrap items-center gap-3 border-t border-sand-200 pt-7">
        <span className="mr-1.5 text-[15px] text-muted">{process.toolsLabel}</span>
        {process.tools.map((tool) => (
          <Chip key={tool}>{tool}</Chip>
        ))}
      </Reveal>
    </Section>
  );
}
