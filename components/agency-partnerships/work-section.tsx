import { ButtonLink } from "@/components/ui/button";
import { CardTag } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { work } from "@/content/agency-partnerships";

export function WorkSection() {
  return (
    <Section id="work" tone="wash" containerClassName="flex flex-col gap-11">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionIntro intro={work.intro} className="flex-1" />
        <ButtonLink href={work.viewAllCta.href} variant="outline" arrow>
          {work.viewAllCta.label}
        </ButtonLink>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {work.projects.map((project) => (
          <Reveal key={project.title} className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-6">
            {project.code ? (
              <div className="overflow-hidden rounded-[14px] border border-sand-200 bg-brand-900">
                <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2">
                  <span className="size-2 rounded-full bg-white/20" />
                  <span className="size-2 rounded-full bg-white/20" />
                  <span className="size-2 rounded-full bg-white/20" />
                  <span className="ml-1.5 font-mono text-[10px] text-brand-200">{project.file}</span>
                </div>
                <pre className="m-0 overflow-x-auto p-3.5 font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-brand-100">{project.code}</pre>
              </div>
            ) : (
              <div className="flex h-[140px] flex-col items-center justify-center gap-2 rounded-[14px] border border-dashed border-sand-300 bg-sand-100 text-[13px] text-muted">
                Design-to-build QA
              </div>
            )}
            <div className="flex items-baseline justify-between gap-3">
              <Heading variant="h6" as="h3">
                {project.title}
              </Heading>
              <CardTag tone="muted">{project.tag}</CardTag>
            </div>
            <dl className="m-0 flex flex-col gap-2 text-[14px]">
              <div className="flex flex-col gap-0.5">
                <dt className="font-semibold text-brand-900">Context</dt>
                <dd className="m-0 text-muted">{project.context}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-semibold text-brand-900">Challenge</dt>
                <dd className="m-0 text-muted">{project.challenge}</dd>
              </div>
              <div className="flex flex-col gap-0.5">
                <dt className="font-semibold text-brand-900">Approach</dt>
                <dd className="m-0 text-muted">{project.approach}</dd>
              </div>
              {project.stack && (
                <div className="flex flex-col gap-0.5">
                  <dt className="font-semibold text-brand-900">Stack</dt>
                  <dd className="m-0 text-muted">{project.stack}</dd>
                </div>
              )}
              <div className="flex flex-col gap-0.5">
                <dt className="font-semibold text-brand-900">Result</dt>
                <dd className="m-0 text-brand-700">{project.result}</dd>
              </div>
            </dl>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
