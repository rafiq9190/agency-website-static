import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { prioritize } from "@/content/mvp";

export function PrioritizeSection() {
  return (
    <Section id="prioritize" containerClassName="grid gap-14 lg:grid-cols-2 lg:items-center">
      <Reveal className="flex flex-col gap-5">
        <SectionIntro intro={prioritize.intro} />
        <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
          {prioritize.checklist.map((item) => (
            <li key={item.title} className="flex flex-col gap-0.5 border-t border-sand-200 pt-3 first:border-t-0 first:pt-0">
              <b className="text-[15px] text-brand-900">{item.title}</b>
              <span className="text-[14px] text-muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal
        delay={100}
        role="img"
        aria-label="Value versus effort matrix for a fictional scheduling product: create shifts and team invites are high value, low effort; subscription billing is high value, higher effort; AI suggestions and custom reports are lower value and higher effort"
        className="relative grid grid-cols-2 gap-3 rounded-[24px] border border-sand-300 bg-white p-6"
      >
        {prioritize.matrix.quadrants.map((q) => (
          <div key={q.label} className="flex flex-col gap-2 rounded-[16px] bg-sand-50 p-4">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{q.label}</span>
            <div className="flex flex-wrap gap-1.5">
              {q.items.map((item) => (
                <span key={item} className="rounded-full bg-white px-2.5 py-1 text-[12px] text-brand-900">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
        <span className="absolute top-3 right-3 rounded-full border border-sand-300 bg-white px-2.5 py-1 font-mono text-[10px] text-muted uppercase">
          {prioritize.matrix.tag}
        </span>
      </Reveal>
    </Section>
  );
}
