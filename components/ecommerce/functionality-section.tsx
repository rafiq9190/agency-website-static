import { Chip } from "@/components/ui/lists";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { functionality } from "@/content/ecommerce";

export function FunctionalitySection() {
  return (
    <Section id="functionality" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={functionality.intro} />
      <div className="flex flex-col">
        {functionality.rows.map((row, i) => (
          <Reveal
            key={row.title}
            delay={i * 60}
            className="grid gap-4 border-t border-sand-300 py-7 first:border-t-0 sm:grid-cols-[220px_1fr]"
          >
            <div className="flex flex-col gap-1.5">
              <Heading variant="h5" as="h3">
                {row.title}
              </Heading>
              <p className="m-0 text-[15px] leading-relaxed text-muted">{row.text}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {row.tags.map((tag) => (
                <Chip key={tag}>{tag}</Chip>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
