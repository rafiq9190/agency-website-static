import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { work } from "@/content/mvp";

export function WorkSection() {
  return (
    <Section id="work" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={work.intro} />

      <Reveal className="grid gap-6 rounded-[26px] border border-sand-300 bg-white p-8 lg:grid-cols-[1.3fr_1fr]">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-sand-100 px-2.5 py-1 font-mono text-[11px] text-muted">{work.flagship.status}</span>
            <span className="font-mono text-[11px] text-muted">{work.flagship.meta}</span>
          </div>
          <Heading variant="h4" as="h3">
            {work.flagship.title}
          </Heading>
          <p className="m-0 text-[15px] leading-relaxed text-muted">{work.flagship.text}</p>
          <span className="mt-2 font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{work.flagship.decisionsLabel}</span>
          <ul className="m-0 flex list-none flex-col gap-2 p-0">
            {work.flagship.decisions.map((d) => (
              <li key={d.title} className="text-[14px] leading-relaxed text-muted">
                <b className="text-brand-900">{d.title}</b> — {d.text}
              </li>
            ))}
          </ul>
          <p className="m-0 text-[13px] text-muted italic">{work.flagship.footnote}</p>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5 rounded-[18px] border border-brand-300 bg-brand-100 p-4">
            <span className="text-[13px] font-semibold text-brand-900">Version 1</span>
            <div className="flex flex-wrap gap-1.5">
              {work.flagship.roadmap.v1.map((item) => (
                <span key={item} className="rounded-full bg-white px-2.5 py-1 text-[12px] text-brand-900">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5 rounded-[18px] border border-sand-200 bg-sand-50 p-4">
            <span className="text-[13px] font-semibold text-brand-900">Version 2</span>
            <div className="flex flex-wrap gap-1.5">
              {work.flagship.roadmap.v2.map((item) => (
                <span key={item} className="rounded-full bg-white px-2.5 py-1 text-[12px] text-muted">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <div className="grid gap-5 sm:grid-cols-3">
        {work.items.map((item, i) => (
          <Reveal key={item.title} delay={(i + 1) * 60} className="flex flex-col gap-3 rounded-[22px] border border-sand-300 bg-white p-6">
            <span className="w-fit rounded-full bg-sand-100 px-2.5 py-1 font-mono text-[11px] text-muted">{item.status}</span>
            <Heading variant="h6" as="h3">
              {item.title}
            </Heading>
            <p className="m-0 text-[14px] leading-relaxed text-muted">{item.text}</p>
          </Reveal>
        ))}
      </div>

      <p className="m-0 text-[14px] text-muted">{work.footnote}</p>
    </Section>
  );
}
