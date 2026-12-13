import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { engineering } from "@/content/mobile-apps";

export function EngineeringSection() {
  return (
    <Section id="engineering" tone="dark" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={engineering.intro} tone="dark" />

      <Reveal className="grid gap-5 sm:grid-cols-3">
        {engineering.columns.map((col) => (
          <div key={col.label} className="flex flex-col gap-3 rounded-[20px] border border-white/15 p-6">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-300 uppercase">{col.label}</span>
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[15px] text-brand-100">
              {col.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </Reveal>

      <p className="m-0 text-[14px] text-brand-300">{engineering.note}</p>
    </Section>
  );
}
