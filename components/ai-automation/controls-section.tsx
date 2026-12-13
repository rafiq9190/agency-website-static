import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { controls } from "@/content/ai-automation";
import { cn } from "@/lib/cn";

export function ControlsSection() {
  const { panel } = controls;

  return (
    <Section id="controls" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={controls.intro} />

      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
        <ol className="m-0 flex list-none flex-col gap-6 p-0">
          {controls.principles.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 60} className="flex gap-3.5 border-t border-sand-300 pt-5 first:border-t-0 first:pt-0">
              <span className="flex size-[26px] shrink-0 items-center justify-center rounded-full border border-brand-900 font-mono text-[11px] text-brand-500">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <strong className="font-display text-base text-brand-900">{item.title}</strong>
                <p className="m-0 text-[15px] leading-relaxed text-muted">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal
          delay={100}
          role="img"
          aria-label="Illustration of an automation control panel with approval rules, a confidence threshold, data settings, an approval queue and an audit log"
          className="flex flex-col gap-5 rounded-[22px] border border-sand-300 bg-white p-7"
        >
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{panel.title}</span>
            <span className="flex items-center gap-1.5 text-[12px] font-semibold text-success-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-success-700" />
              Running
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {panel.toggles.map((toggle) => (
              <div key={toggle.label} className="flex items-center justify-between gap-3 text-[14px] text-brand-900">
                <span>{toggle.label}</span>
                <span className={cn("flex h-5 w-9 items-center rounded-full p-0.5", toggle.on ? "justify-end bg-brand-900" : "justify-start bg-sand-300")}>
                  <span className="size-4 rounded-full bg-white" />
                </span>
              </div>
            ))}
            <div className="flex items-center justify-between gap-3 text-[14px] text-brand-900">
              <span>{panel.confidenceLabel}</span>
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-sand-200">
                  <div className="h-full rounded-full bg-brand-900" style={{ width: "80%" }} />
                </div>
                <strong>{panel.confidenceValue}</strong>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-xl border border-sand-200 bg-brand-50 p-4">
            <span className="font-mono text-[11px] text-brand-500 uppercase">Waiting for approval</span>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13px] text-brand-900">{panel.queueItem.label}</span>
              <div className="flex gap-2">
                <span className="rounded-full bg-brand-900 px-3 py-1 text-[11px] font-semibold text-white">Approve</span>
                <span className="rounded-full border border-sand-300 px-3 py-1 text-[11px] font-semibold text-muted">Review</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 border-t border-sand-200 pt-4">
            <span className="mb-1 font-mono text-[11px] text-brand-500 uppercase">Audit log</span>
            {panel.audit.map((entry) => (
              <span key={entry.time} className="text-[12.5px] text-muted">
                <em className="mr-2 font-mono text-[11px] text-brand-500 not-italic">{entry.time}</em>
                {entry.text}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-sand-200 pt-4">
            <span className="rounded-full border border-sand-300 px-3 py-1.5 text-[12px] font-semibold text-muted">Pause automation</span>
            <span className="font-mono text-[11px] text-muted uppercase">Illustrative</span>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
