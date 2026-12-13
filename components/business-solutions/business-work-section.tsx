import { ButtonLink } from "@/components/ui/button";
import { CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { work } from "@/content/business-solutions";
import { cn } from "@/lib/cn";

export function BusinessWorkSection() {
  return (
    <Section id="work" containerClassName="flex flex-col gap-11">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionIntro intro={work.intro} className="flex-1" />
        <ButtonLink href={work.viewAllCta.href} variant="outline" arrow>
          {work.viewAllCta.label}
        </ButtonLink>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {work.projects.map((project) => (
          <Reveal
            key={project.title}
            className={cn(
              "flex flex-col gap-3.5 rounded-[22px] p-7",
              project.placeholder ? "border-[1.5px] border-dashed border-sand-300 bg-sand-50" : "border border-sand-300 bg-white",
            )}
          >
            <div className="flex items-baseline justify-between gap-3">
              <Heading variant="h5" as="h3">
                {project.title}
              </Heading>
              <CardTag tone="muted">{project.tag}</CardTag>
            </div>
            {project.subtitle && <span className="font-mono text-[12px] text-muted">{project.subtitle}</span>}
            {project.description && <p className="m-0 text-[15px] leading-relaxed text-muted">{project.description}</p>}
            {project.challenge && (
              <dl className="m-0 flex flex-col gap-2 text-[14px]">
                <div className="flex flex-col gap-0.5">
                  <dt className="font-semibold text-brand-900">Challenge</dt>
                  <dd className="m-0 text-muted">{project.challenge}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-semibold text-brand-900">Approach</dt>
                  <dd className="m-0 text-muted">{project.approach}</dd>
                </div>
                <div className="flex flex-col gap-0.5">
                  <dt className="font-semibold text-brand-900">Outcome</dt>
                  <dd className="m-0 text-brand-700">{project.outcome}</dd>
                </div>
              </dl>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
