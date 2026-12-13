import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { ecosystem } from "@/content/ecommerce";

export function EcosystemSection() {
  return (
    <Section id="ecosystem" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={ecosystem.intro} />

      <Reveal
        role="img"
        aria-label="Diagram: an order placed in the store sends updates to payments, inventory, accounting, shipping, email marketing and analytics"
        className="flex flex-col items-center gap-8"
      >
        <div className="flex flex-col items-center gap-1.5 rounded-[22px] border border-brand-300 bg-white px-8 py-5 text-center">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{ecosystem.source.label}</span>
          <span className="font-display text-xl font-bold text-brand-900">{ecosystem.source.title}</span>
          <span className="text-[13px] text-muted">{ecosystem.source.meta}</span>
        </div>

        <div className="grid w-full grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          {ecosystem.targets.map((target) => (
            <div key={target.name} className="flex flex-col gap-1.5 rounded-[18px] border border-sand-300 bg-white p-5">
              <span className="font-display text-base font-bold text-brand-900">{target.name}</span>
              <span className="text-[14px] leading-snug text-muted">{target.text}</span>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
