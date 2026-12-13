import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { compare } from "@/content/headless-cms";

export function CompareSection() {
  return (
    <Section id="compare" tone="wash" containerClassName="flex flex-col gap-10">
      <SectionIntro intro={compare.intro} />

      <Reveal className="overflow-x-auto rounded-[22px] border-[1.5px] border-sand-200 bg-white">
        <table className="w-full min-w-[720px] border-collapse text-[15px]" role="table" aria-label="Comparison of traditional and headless CMS architecture">
          <thead>
            <tr>
              <th scope="col" className="border-b-[1.5px] border-sand-200 bg-brand-100 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-muted uppercase" />
              <th scope="col" className="border-b-[1.5px] border-sand-200 bg-brand-100 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-muted uppercase">
                {compare.columns.traditional}
              </th>
              <th scope="col" className="border-b-[1.5px] border-sand-200 bg-brand-900 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-white uppercase">
                {compare.columns.headless}
              </th>
            </tr>
          </thead>
          <tbody>
            {compare.rows.map((row) => (
              <tr key={row.label}>
                <th scope="row" className="border-b border-sand-100 px-6 py-4 text-left align-top font-display font-bold text-brand-900">
                  {row.label}
                </th>
                <td className="border-b border-sand-100 px-6 py-4 align-top leading-relaxed text-muted">{row.traditional}</td>
                <td className="border-b border-sand-100 bg-brand-50 px-6 py-4 align-top leading-relaxed font-medium text-brand-900">{row.headless}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </Section>
  );
}
