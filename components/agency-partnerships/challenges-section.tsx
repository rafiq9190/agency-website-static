import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { challenges } from "@/content/agency-partnerships";

export function ChallengesSection() {
  return (
    <Section id="challenges" tone="dark" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={challenges.intro} tone="dark" />

      <Reveal role="table" aria-label="Agency challenges and how we help" className="flex flex-col overflow-hidden rounded-[18px] border border-brand-700">
        <div role="row" className="hidden gap-4 bg-brand-800 px-6 py-4 text-[12px] font-semibold text-brand-200 sm:grid sm:grid-cols-[1fr_1fr_1fr]">
          {challenges.columns.map((c) => (
            <span key={c} role="columnheader">
              {c}
            </span>
          ))}
        </div>
        {challenges.rows.map((row) => (
          <div key={row.n} role="row" className="grid grid-cols-1 gap-3 border-t border-brand-700 bg-brand-800/60 px-6 py-5 text-[15px] sm:grid-cols-[1fr_1fr_1fr]">
            <span role="cell" className="flex gap-2.5 font-medium text-white">
              <b className="font-mono text-[12px] font-bold text-gold-400">{row.n}</b>
              {row.when}
            </span>
            <span role="cell" className="text-brand-200">
              {row.risk}
            </span>
            <span role="cell" className="text-brand-100">
              {row.help}
            </span>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
