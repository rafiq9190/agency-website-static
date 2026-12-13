import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { explain } from "@/content/headless-cms";

export function ExplainSection() {
  return (
    <Section id="explain" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={explain.intro} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal className="flex flex-col gap-5 rounded-[22px] border border-sand-300 bg-white p-7">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{explain.traditional.label}</span>
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-sand-100 p-3 text-[13px] font-semibold text-brand-900">
            {explain.traditional.flow.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">→</span>}
                {step}
              </span>
            ))}
          </div>
          <span className="self-start rounded-full border border-sand-300 px-3 py-1 text-[13px] text-muted">
            {explain.traditional.out}
          </span>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px]">
            {explain.traditional.pros.map((p) => (
              <li key={p} className="text-success-700">
                + {p}
              </li>
            ))}
            {explain.traditional.cons.map((c) => (
              <li key={c} className="text-brand-700">
                − {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={90} className="flex flex-col gap-5 rounded-[22px] border-[1.5px] border-brand-900 bg-brand-100 p-7">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-900 uppercase">{explain.headless.label}</span>
          <div className="flex flex-wrap items-center gap-2 rounded-xl bg-white p-3 text-[13px] font-semibold text-brand-900">
            {explain.headless.flow.map((step, i) => (
              <span key={step} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">→</span>}
                {step}
              </span>
            ))}
            <span aria-hidden="true">→</span>
            <span className="flex flex-wrap gap-1.5">
              {explain.headless.outs.map((out) => (
                <span key={out} className="rounded-full bg-brand-900 px-2 py-0.5 text-[11px] text-white">
                  {out}
                </span>
              ))}
            </span>
          </div>
          <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14px]">
            {explain.headless.pros.map((p) => (
              <li key={p} className="text-success-700">
                + {p}
              </li>
            ))}
            {explain.headless.cons.map((c) => (
              <li key={c} className="text-brand-700">
                − {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal className="rounded-[18px] border border-gold-400/50 bg-sand-100 p-5 text-[15px] leading-relaxed text-brand-900">
        {explain.honest}
      </Reveal>
    </Section>
  );
}
