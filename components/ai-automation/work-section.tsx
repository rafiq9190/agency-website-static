import { CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { work } from "@/content/ai-automation";

export function WorkSection() {
  const { featured } = work;

  return (
    <Section id="work" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={work.intro} />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <Reveal className="flex flex-col gap-5 rounded-[22px] border border-sand-300 bg-white p-7">
          <div
            role="img"
            aria-label="Concept: a home services company's inbox, before with unread requests piling up, and after with requests sorted into booked jobs, quotes and questions"
            className="grid grid-cols-[1fr_1fr] gap-4"
          >
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] text-muted uppercase">Before · shared inbox</span>
              {featured.before.map((line) => (
                <span key={line} className="truncate rounded-lg bg-brand-50 px-3 py-2 text-[13px] text-muted">
                  {line}
                </span>
              ))}
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-mono text-[11px] text-muted uppercase">After · sorted automatically</span>
              {featured.after.map((item) => (
                <span key={item.label} className="flex flex-col rounded-lg bg-brand-100 px-3 py-2 text-[13px]">
                  <strong className="text-brand-900">{item.label}</strong>
                  <span className="text-muted">{item.text}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <CardTag tone="muted">{featured.tag}</CardTag>
            <span className="font-mono text-[11px] text-muted">{featured.meta}</span>
          </div>
          <Heading variant="h4" as="h3">
            {featured.title}
          </Heading>
          <p className="m-0 text-[15px] leading-relaxed text-muted">{featured.text}</p>
        </Reveal>

        <div className="flex flex-col gap-5">
          {work.projects.map((project, i) => (
            <Reveal
              key={project.title}
              delay={(i + 1) * 80}
              className="flex flex-1 flex-col gap-3 rounded-[22px] border border-sand-300 bg-white p-7"
            >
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
