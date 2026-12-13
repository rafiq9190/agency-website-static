import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { compare } from "@/content/mvp";
import { cn } from "@/lib/cn";

export function CompareSection() {
  return (
    <Section id="compare" containerClassName="flex flex-col gap-10">
      <SectionIntro intro={compare.intro} />

      <Reveal role="table" aria-label="Comparison of a prototype, an MVP and a full product" className="flex flex-col overflow-hidden rounded-[18px] border border-sand-300">
        <div role="row" className="grid grid-cols-1 gap-2 bg-sand-100 px-5 py-3 text-[12px] font-semibold text-muted sm:grid-cols-4">
          <span role="columnheader" />
          {compare.columns.map((c) => (
            <span key={c.name} role="columnheader" className={cn(c.isUs && "text-brand-900")}>
              {c.name}
            </span>
          ))}
        </div>
        {compare.rows.map((row) => (
          <div key={row.key} role="row" className="grid grid-cols-1 gap-2 border-t border-sand-200 bg-white px-5 py-4 text-[14px] sm:grid-cols-4">
            <b role="rowheader" className="text-brand-900">
              {row.label}
            </b>
            {compare.columns.map((c) => (
              <span key={c.name} role="cell" className={cn(c.isUs ? "font-medium text-brand-900" : "text-muted")}>
                {c[row.key]}
              </span>
            ))}
          </div>
        ))}
      </Reveal>

      <p className="m-0 text-[15px] text-muted">
        <strong className="text-brand-900">We&rsquo;ll tell you if you don&rsquo;t need an MVP yet.</strong>{" "}
        {compare.honest.replace("We'll tell you if you don't need an MVP yet. ", "")}
      </p>
    </Section>
  );
}
