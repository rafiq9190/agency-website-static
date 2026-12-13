import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { architecture } from "@/content/custom-software";

export function ArchitectureSection() {
  return (
    <Section id="architecture" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={architecture.intro} tone="dark" />
      <ol className="m-0 flex list-none flex-col gap-7 p-0">
        {architecture.layers.map((layer, i) => (
          <Reveal
            as="li"
            key={layer.name}
            delay={i * 70}
            className="grid gap-6 border-t border-white/15 pt-7 sm:grid-cols-[1fr_1fr_1fr]"
          >
            <div className="flex items-start gap-3">
              <span className="font-mono text-[13px] text-brand-300">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-lg font-bold text-white">{layer.name}</span>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-300 uppercase">What it is</span>
              <p className="m-0 text-[15px] leading-relaxed text-brand-200">{layer.what}</p>
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[11px] tracking-[0.08em] text-brand-300 uppercase">Why it&rsquo;s separate</span>
              <p className="m-0 text-[15px] leading-relaxed text-brand-200">{layer.why}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
