import { ButtonLink } from "@/components/ui/button";
import { CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { work } from "@/content/custom-software";

export function WorkSection() {
  return (
    <Section id="work" tone="wash" containerClassName="flex flex-col gap-11">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionIntro intro={work.intro} className="flex-[1_1_auto]" />
        <ButtonLink href={work.viewAllCta.href} variant="outline" arrow>
          {work.viewAllCta.label}
        </ButtonLink>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="flex flex-col gap-3.5 rounded-[22px] border border-sand-300 bg-white p-7">
          <div className="h-[220px] rounded-2xl bg-brand-100" />
          <div className="flex flex-wrap items-center gap-3">
            <CardTag tone="muted">{work.featured.tag}</CardTag>
            <span className="font-mono text-[11px] text-muted">{work.featured.meta}</span>
          </div>
          <Heading variant="h4" as="h3">
            {work.featured.title}
          </Heading>
          <p className="m-0 text-[15px] leading-relaxed text-muted">{work.featured.text}</p>
        </Reveal>

        <div className="flex flex-col gap-5">
          {work.projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={(i + 1) * 80}
              className="flex flex-1 flex-col gap-3 rounded-[22px] border border-sand-300 bg-white p-7"
            >
              <div className="h-[100px] rounded-2xl bg-brand-100" />
              <div className="flex flex-wrap items-center gap-3">
                <CardTag tone="muted">{project.tag}</CardTag>
                {project.meta && <span className="font-mono text-[11px] text-muted">{project.meta}</span>}
              </div>
              <Heading variant="h6" as="h3">
                {project.title}
              </Heading>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{project.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
