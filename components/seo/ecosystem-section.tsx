import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { ecosystem } from "@/content/seo";

export function EcosystemSection() {
  return (
    <Section id="ecosystem" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={ecosystem.intro} />

      <Reveal
        role="img"
        aria-label="Diagram: a growth loop of found, visit, convert, follow up and measure, feeding back into improvement"
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"
      >
        {ecosystem.loop.map((step) => (
          <a
            key={step.title}
            href={step.linkHref}
            className="flex flex-col gap-1.5 rounded-[18px] border border-sand-300 bg-white p-5 no-underline transition-colors duration-200 hover:border-brand-900"
          >
            <span className="font-display text-[17px] font-bold text-brand-900">{step.title}</span>
            <span className="text-[13px] text-muted">{step.text}</span>
            <span className="mt-1.5 text-[13px] font-semibold text-brand-500">{step.linkLabel} →</span>
          </a>
        ))}
      </Reveal>

      <p className="m-0 text-[15px] text-muted">
        {ecosystem.footnote.text}{" "}
        <a href={ecosystem.footnote.linkHref} className="font-semibold text-brand-900">
          {ecosystem.footnote.linkLabel}
        </a>{" "}
        {ecosystem.footnote.end}
      </p>
    </Section>
  );
}
