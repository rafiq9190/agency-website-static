import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { types } from "@/content/seo";

export function TypesSection() {
  return (
    <Section id="types" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={types.intro} />

      <Reveal role="table" aria-label="SEO priorities by business type" className="flex flex-col overflow-hidden rounded-[18px] border border-sand-300">
        <div role="row" className="grid grid-cols-1 gap-2 bg-sand-100 px-5 py-3 text-[12px] font-semibold text-muted sm:grid-cols-3">
          <span role="columnheader">{types.columns.type}</span>
          <span role="columnheader">{types.columns.matters}</span>
          <span role="columnheader">{types.columns.steps}</span>
        </div>
        {types.rows.map((row) => (
          <div
            key={row.type}
            role="row"
            className="grid grid-cols-1 gap-2 border-t border-sand-200 bg-white px-5 py-4 text-[14px] sm:grid-cols-3"
          >
            <b role="rowheader" className="text-brand-900">
              {row.type}
            </b>
            <span role="cell" className="text-muted">
              {row.matters}
            </span>
            <span role="cell" className="text-muted">
              {row.steps}
            </span>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
