import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { architecture } from "@/content/mvp";

export function ArchitectureSection() {
  return (
    <Section id="architecture" tone="wash" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={architecture.intro} />

      <Reveal
        role="img"
        aria-label="Architecture evolution: version one is a single well-organized application with a database; at growth stage, modules separate and integrations are added; at scale, heavy parts become separate services"
        className="grid gap-4 lg:grid-cols-3 lg:items-center"
      >
        {architecture.stages.map((stage) => (
          <div key={stage.label} className="flex flex-col gap-3 rounded-[22px] border border-sand-300 bg-white p-6">
            <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{stage.label}</span>
            <div className="flex flex-col gap-1.5">
              {stage.items.map((item) => (
                <span key={item} className="rounded-lg border border-sand-200 px-3.5 py-2.5 text-[13px] text-brand-900">
                  {item}
                </span>
              ))}
            </div>
            <p className="m-0 text-[14px] leading-relaxed text-muted">{stage.text}</p>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
