import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/typography";
import { headingText } from "@/components/ui/heading";
import { method } from "@/content/mvp";

export function MethodSection() {
  return (
    <Section id="method" tone="wash" containerClassName="grid gap-14 lg:grid-cols-2 lg:items-center">
      <Reveal
        role="img"
        aria-label="Illustration of a two-week sprint cycle: plan, build, demo and feedback, with a backlog board of to-do, in-progress and done items"
        className="flex flex-col gap-4 rounded-[24px] border border-sand-300 bg-white p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {method.cycle.map((step) => (
              <span key={step} className="rounded-full bg-sand-100 px-3 py-1.5 text-[12px] font-semibold text-brand-900">
                {step}
              </span>
            ))}
          </div>
          <b className="text-[13px] text-brand-900">{method.cycleLabel}</b>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {method.board.map((col) => (
            <div key={col.column} className="flex flex-col gap-1.5 rounded-[16px] bg-sand-50 p-3">
              <span className="font-mono text-[10px] tracking-[0.08em] text-brand-500 uppercase">{col.column}</span>
              {col.items.map((item) => (
                <span key={item} className="rounded-lg bg-white px-2.5 py-2 text-[12px] text-brand-900">
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
        <span className="self-start rounded-full border border-sand-300 px-2.5 py-1 font-mono text-[10px] text-muted uppercase">{method.boardTag}</span>
      </Reveal>

      <Reveal delay={100} className="flex flex-col gap-5">
        <Eyebrow>{method.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{headingText({ title: method.intro.title })}</Heading>
        <ul className="m-0 flex list-none flex-col gap-3 p-0">
          {method.checklist.map((item) => (
            <li key={item.title} className="flex flex-col gap-0.5">
              <b className="text-[15px] text-brand-900">{item.title}</b>
              <span className="text-[14px] text-muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
