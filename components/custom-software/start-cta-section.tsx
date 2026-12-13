import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading, headingText } from "@/components/ui/heading";
import { start } from "@/content/custom-software";

export function StartCtaSection() {
  return (
    <Section id="start" tone="wash" containerClassName="flex flex-col items-center gap-8 text-center">
      <Reveal className="flex flex-col items-center gap-8">
        <Heading variant="h1" className="max-w-[820px]">
          {headingText({ title: start.title, accent: start.titleAccent })}
        </Heading>
        <p className="m-0 max-w-[620px] text-[19px] leading-relaxed text-muted">{start.description}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <ButtonLink href={start.primaryCta.href} size="lg" pulse arrow className="font-bold">
            {start.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={start.secondaryCta.href} variant="outline" size="lg">
            {start.secondaryCta.label}
          </ButtonLink>
        </div>
        <p className="m-0 text-[15px] text-muted">{start.agencyNote}</p>
      </Reveal>
    </Section>
  );
}
