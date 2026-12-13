import { CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { work } from "@/content/seo";

export function WorkSection() {
  return (
    <Section id="work" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={work.intro} />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-7">
          <div className="flex flex-wrap items-center gap-3">
            <CardTag tone="muted">{work.featured.tag}</CardTag>
            <span className="font-mono text-[11px] text-muted">{work.featured.meta}</span>
          </div>
          <Heading variant="h4" as="h3">
            {work.featured.title}
          </Heading>
          <p className="m-0 text-[15px] leading-relaxed text-muted">{work.featured.text}</p>
          <div className="flex flex-col gap-0 overflow-hidden rounded-lg border border-sand-200">
            <div className="grid grid-cols-5 gap-2 bg-sand-100 px-3.5 py-2 text-[11px] font-semibold text-muted">
              <span>Measurement</span>
              <span>Before</span>
              <span>After</span>
              <span>Dates</span>
              <span>Source</span>
            </div>
            {work.featured.metrics.map((m) => (
              <div key={m.label} className="grid grid-cols-5 gap-2 border-t border-sand-100 px-3.5 py-2 text-[13px] text-brand-900">
                <span className="font-medium">{m.label}</span>
                <span>{m.before}</span>
                <span>{m.after}</span>
                <span>{m.dates}</span>
                <span className="text-muted">{m.source}</span>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="flex flex-col gap-5">
          {work.projects.map((project, i) => (
            <Reveal key={project.title} delay={(i + 1) * 80} className="flex flex-1 flex-col gap-3 rounded-[22px] border border-sand-300 bg-white p-7">
              <CardTag tone="muted">{project.tag}</CardTag>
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
