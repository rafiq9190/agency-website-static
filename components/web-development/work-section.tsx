import { CardTag } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { work } from "@/content/web-development";

export function WorkSection() {
  return (
    <Section id="work" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={work.intro} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
        {work.projects.map((project, i) => (
          <Reveal
            key={project.title}
            delay={(i % 4) * 70}
            className="flex flex-col gap-3.5 rounded-[22px] border border-sand-300 bg-white p-7"
          >
            <div className="h-[140px] rounded-2xl bg-brand-100" />
            <div className="flex flex-wrap items-center gap-3">
              <CardTag tone="muted">{project.tag}</CardTag>
              <span className="font-mono text-[11px] text-muted">{project.meta}</span>
            </div>
            <Heading variant="h5" as="h3">
              {project.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{project.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
