import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { features } from "@/content/web-development";

export function FeaturesSection() {
  return (
    <Section id="features" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={features.intro} />

      <Reveal className="overflow-x-auto rounded-[22px] border-[1.5px] border-sand-200 bg-white">
        <table className="w-full min-w-[720px] border-collapse text-[15px]">
          <thead>
            <tr>
              <th scope="col" className="border-b-[1.5px] border-sand-200 bg-brand-100 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                Feature
              </th>
              <th scope="col" className="border-b-[1.5px] border-sand-200 bg-brand-100 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                What it means for you
              </th>
              <th scope="col" className="border-b-[1.5px] border-sand-200 bg-brand-100 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                Technical detail
              </th>
            </tr>
          </thead>
          <tbody>
            {features.rows.map((row) => (
              <tr key={row.feature}>
                <th scope="row" className="border-b border-sand-100 px-6 py-4 text-left align-top font-display font-bold text-brand-900">
                  {row.feature}
                </th>
                <td className="border-b border-sand-100 px-6 py-4 align-top leading-relaxed text-muted">{row.meaning}</td>
                <td className="border-b border-sand-100 px-6 py-4 align-top font-mono text-[13px] text-brand-500">{row.detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <Reveal className="flex flex-wrap items-center gap-4 rounded-[20px] border border-brand-300 bg-white px-7 py-[22px]">
        <span className="text-[13px] font-semibold text-brand-500">{features.deliverablesLabel}</span>
        <div className="flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] text-brand-500">
          {features.deliverables.map((item) => (
            <span key={item}>✓ {item}</span>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
