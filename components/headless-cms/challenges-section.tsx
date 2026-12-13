import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { challenges } from "@/content/headless-cms";

export function ChallengesSection() {
  return (
    <Section id="challenges" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={challenges.intro} tone="dark" />
      <ol className="m-0 flex list-none flex-col gap-7 p-0">
        {challenges.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.quote}
            delay={i * 70}
            className="grid gap-6 border-t border-white/15 pt-7 sm:grid-cols-[1fr_1fr_1fr]"
          >
            <q className="m-0 font-display text-xl font-bold text-white not-italic">{item.quote}</q>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-300 uppercase">Usually caused by</span>
              <p className="m-0 text-[15px] leading-relaxed text-brand-200">{item.cause}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-300 uppercase">Headless helps by</span>
              <p className="m-0 text-[15px] leading-relaxed text-brand-200">{item.fix}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
