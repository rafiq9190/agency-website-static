import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { tools } from "@/content/seo";

export function ToolsSection() {
  return (
    <Section id="tools" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={tools.intro} />

      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <Reveal
          role="img"
          aria-label="Illustration of a monthly report with search impressions, clicks, calls and quote requests"
          className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-white p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <b className="text-[16px] text-brand-900">{tools.report.title}</b>
            <span className="font-mono text-[11px] text-muted">{tools.report.meta}</span>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {tools.report.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="text-[12px] text-muted">{stat.label}</span>
                <b className="font-display text-xl text-brand-900">{stat.value}</b>
                <span className="text-[11px] text-brand-500">Source: {stat.source}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1 border-t border-sand-100 pt-4 text-[13px]">
            <span className="font-mono text-[11px] font-semibold text-brand-500 uppercase">What we changed</span>
            <span className="text-muted">{tools.report.changed}</span>
            <span className="mt-2 font-mono text-[11px] font-semibold text-brand-500 uppercase">Next month</span>
            <span className="text-muted">{tools.report.next}</span>
          </div>
        </Reveal>

        <Reveal delay={100} as="ul" className="m-0 flex list-none flex-col gap-4 p-0">
          {tools.items.map((item) => (
            <li key={item.title} className="flex flex-col gap-1 border-b border-sand-100 pb-4 last:border-b-0 last:pb-0">
              <b className="text-[15px] text-brand-900">{item.title}</b>
              <span className="text-[14px] text-muted">{item.text}</span>
            </li>
          ))}
        </Reveal>
      </div>
    </Section>
  );
}
