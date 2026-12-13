import { ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { grow } from "@/content/agency-partnerships";

export function GrowSection() {
  return (
    <Section id="grow" containerClassName="flex flex-col gap-14">
      <SectionIntro intro={grow.intro} />

      <ol className="m-0 grid list-none gap-6 p-0 lg:grid-cols-3">
        {grow.stages.map((stage) => (
          <Reveal as="li" key={stage.stage} className="flex flex-col gap-3 rounded-[20px] border border-sand-300 bg-white p-7">
            <span className="font-mono text-[12px] font-semibold text-brand-500">{stage.stage}</span>
            <Heading variant="h5" as="h3">
              {stage.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{stage.text}</p>
            <Chip>{stage.chip}</Chip>
          </Reveal>
        ))}
      </ol>

      <Reveal>
        <ButtonLink href={grow.cta.href} variant="primary" arrow className="font-bold">
          {grow.cta.label}
        </ButtonLink>
      </Reveal>
    </Section>
  );
}
