import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { solutions } from "@/content/custom-software";

export function SolutionsSection() {
  return (
    <Section id="solutions" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={solutions.intro} />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {solutions.items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={(i % 3) * 70}
            className="flex flex-col gap-2 rounded-[22px] border border-sand-300 bg-white p-7"
          >
            <Heading variant="h5" as="h3">
              {item.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>

      <p className="m-0 text-[15px] text-muted">{solutions.crossSellNote}</p>
    </Section>
  );
}
