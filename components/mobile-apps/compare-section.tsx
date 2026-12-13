import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { compare } from "@/content/mobile-apps";
import { cn } from "@/lib/cn";

export function CompareSection() {
  return (
    <Section id="compare" containerClassName="flex flex-col gap-10">
      <SectionIntro intro={compare.intro} />

      <Reveal role="table" aria-label="Comparison of cross-platform, native and progressive web apps" className="flex flex-col overflow-hidden rounded-[18px] border border-sand-300">
        <div role="row" className="grid grid-cols-1 gap-2 bg-sand-100 px-5 py-3 text-[12px] font-semibold text-muted sm:grid-cols-4">
          <span role="columnheader" />
          {compare.columns.map((c, i) => (
            <span key={c} role="columnheader" className={cn(i === 0 && "text-brand-900")}>
              {c}
            </span>
          ))}
        </div>
        {compare.rows.map((row) => (
          <div key={row.label} role="row" className="grid grid-cols-1 gap-2 border-t border-sand-200 bg-white px-5 py-4 text-[14px] sm:grid-cols-4">
            <b role="rowheader" className="text-brand-900">
              {row.label}
            </b>
            {row.values.map((v, i) => (
              <span key={v} role="cell" className={cn(i === 0 ? "font-medium text-brand-900" : "text-muted")}>
                {v}
              </span>
            ))}
          </div>
        ))}
      </Reveal>

      <p className="m-0 text-[15px] text-muted">
        <strong className="text-brand-900">We recommend by need, not habit.</strong> {compare.note.replace("We recommend by need, not habit. ", "")}
      </p>
    </Section>
  );
}
