import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { work } from "@/content/mobile-apps";

export function WorkSection() {
  return (
    <Section id="work" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={work.intro} />

      <div className="grid gap-5 sm:grid-cols-2">
        {work.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 50} className="flex flex-col gap-3 rounded-[22px] border border-sand-300 bg-white p-7">
            <span className="w-fit rounded-full bg-sand-100 px-2.5 py-1 font-mono text-[11px] text-muted">{item.status}</span>
            <Heading variant="h6" as="h3">
              {item.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>

      <p className="m-0 text-[14px] text-muted">{work.footnote}</p>
    </Section>
  );
}
