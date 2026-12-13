import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { challenges } from "@/content/mobile-apps";

export function ChallengesSection() {
  return (
    <Section id="challenges" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={challenges.intro} tone="dark" />
      <ol className="m-0 flex list-none flex-col gap-0 p-0">
        {challenges.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.quote}
            delay={i * 60}
            className="grid gap-4 border-t border-white/15 py-5 sm:grid-cols-[1fr_1fr]"
          >
            <q className="m-0 font-display text-lg font-bold text-white not-italic">{item.quote}</q>
            <div className="flex flex-col gap-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] text-brand-300 uppercase">Usually because</span>
                <p className="m-0 text-[15px] leading-relaxed text-brand-200">{item.because}</p>
              </div>
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[11px] text-brand-300 uppercase">What we do</span>
                <p className="m-0 text-[15px] leading-relaxed text-brand-100">{item.whatWeDo}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
