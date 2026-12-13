import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { compare } from "@/content/custom-software";

export function CompareSection() {
  return (
    <Section id="compare" containerClassName="flex flex-col gap-10">
      <SectionIntro intro={compare.intro} />

      <Reveal className="overflow-x-auto rounded-[22px] border-[1.5px] border-sand-200 bg-white">
        <table className="w-full min-w-[820px] border-collapse text-[15px]">
          <thead>
            <tr>
              <th scope="col" className="border-b-[1.5px] border-sand-200 bg-brand-100 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-muted uppercase" />
              {compare.columns.map((col) => (
                <th
                  key={col.name}
                  scope="col"
                  className="border-b-[1.5px] border-sand-200 bg-brand-100 px-6 py-3.5 text-left font-mono text-[11px] tracking-[0.08em] text-muted uppercase"
                >
                  {col.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compare.rows.map((row) => (
              <tr key={row.key}>
                <th scope="row" className="border-b border-sand-100 px-6 py-4 text-left align-top font-display font-bold text-brand-900">
                  {row.label}
                </th>
                {compare.columns.map((col) => (
                  <td key={col.name} className="border-b border-sand-100 px-6 py-4 align-top leading-relaxed text-muted">
                    {col[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>

      <p className="m-0 text-[15px] text-muted">{compare.note}</p>
    </Section>
  );
}
