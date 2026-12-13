import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { ownership } from "@/content/mvp";

export function OwnershipSection() {
  return (
    <Section id="ownership" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={ownership.intro} />

      <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5 p-0">
        {ownership.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={(i % 3) * 70} className="flex flex-col gap-1.5 rounded-[20px] border border-sand-200 bg-white p-6">
            <span className="font-display text-base font-bold text-brand-900">{item.title}</span>
            <span className="text-[14px] leading-snug text-muted">{item.text}</span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
