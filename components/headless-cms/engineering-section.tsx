import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { engineering } from "@/content/headless-cms";

export function EngineeringSection() {
  return (
    <Section id="engineering" tone="dark" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={engineering.intro} tone="dark" />

      <Reveal className="grid gap-6 sm:grid-cols-3">
        {engineering.columns.map((col) => (
          <div key={col.label} className="flex flex-col gap-3">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-300 uppercase">{col.label}</span>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px] text-brand-200">
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>

      <p className="m-0 text-[14px] text-brand-300/80">{engineering.note}</p>
    </Section>
  );
}
