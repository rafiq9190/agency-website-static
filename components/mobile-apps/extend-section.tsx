import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { extend } from "@/content/mobile-apps";

export function ExtendSection() {
  return (
    <Section id="extend" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={extend.intro} />

      <Reveal
        role="img"
        aria-label="Illustration: a desktop dashboard with many features, of which three of the most used are turned into a simple mobile app that uses the same API"
        className="grid items-center gap-6 rounded-[22px] border border-sand-300 bg-white p-7 lg:grid-cols-[1.3fr_auto_0.9fr]"
      >
        <div className="flex flex-col gap-2 rounded-xl border border-sand-200 p-4">
          <span className="font-mono text-[11px] text-muted">Your existing platform</span>
          <div className="grid grid-cols-[0.5fr_1fr] gap-2">
            <div className="flex flex-col gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <span key={i} className={i % 2 === 0 ? "h-3 rounded bg-brand-900/20" : "h-3 rounded bg-sand-200"} />
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="h-3 w-2/3 rounded bg-sand-200" />
              <span className="h-10 rounded bg-sand-100" />
              <span className="h-3 w-1/2 rounded bg-sand-200" />
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <span className="font-mono text-[11px] text-brand-500">Same API</span>
          <span aria-hidden="true" className="text-2xl text-brand-500">
            →
          </span>
        </div>
        <div className="flex flex-col gap-2 rounded-xl border border-brand-900 bg-brand-100 p-4">
          <span className="font-display text-sm font-bold text-brand-900">Mobile app</span>
          <span className="rounded-lg bg-white px-3 py-2 text-[13px] text-brand-900">Today&rsquo;s jobs</span>
          <span className="rounded-lg bg-white px-3 py-2 text-[13px] text-brand-900">Approvals</span>
          <span className="rounded-lg bg-white px-3 py-2 text-[13px] text-brand-900">Notifications</span>
        </div>
      </Reveal>

      <ol className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6 p-0">
        {extend.steps.map((step, i) => (
          <Reveal as="li" key={step.number} delay={i * 50} className="flex flex-col gap-2 rounded-[18px] border border-sand-200 bg-white p-6">
            <span className="font-mono text-[13px] text-brand-500">{step.number}</span>
            <span className="font-display text-base font-bold text-brand-900">{step.title}</span>
            <p className="m-0 text-[14px] leading-relaxed text-muted">{step.text}</p>
            <span className="mt-1 self-start rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-semibold text-brand-900">{step.tag}</span>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
