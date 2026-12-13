import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { aiAutomationHero } from "@/content/ai-automation";
import { cn } from "@/lib/cn";

function HeroVisual() {
  const { visual } = aiAutomationHero;

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-[0_40px_90px_rgb(11_70_80/0.18)]">
        <div className="flex flex-col gap-2 border-b border-sand-200 bg-brand-100 p-4">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-[11px] text-muted">{visual.message.from}</span>
            <span className="font-mono text-[11px] text-muted">{visual.message.time}</span>
          </div>
          <p className="m-0 text-[14px] leading-snug text-brand-900">{visual.message.text}</p>
        </div>

        <div className="flex flex-wrap gap-2 p-4">
          {visual.pipeline.map((step) => (
            <span
              key={step.label}
              className={cn(
                "flex flex-col gap-0.5 rounded-xl border px-3 py-2",
                step.ai ? "border-brand-500 bg-brand-100" : "border-sand-200 bg-white",
              )}
            >
              <span className="text-[12px] font-bold text-brand-900">{step.label}</span>
              <span className="font-mono text-[10px] text-muted">{step.note}</span>
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-sand-200 bg-brand-50 p-4">
          {visual.outputs.map((output) => (
            <div key={output.title} className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-[10px] text-brand-500 uppercase">{output.tag}</span>
                <span className="text-[13px] font-semibold text-brand-900">{output.title}</span>
              </div>
              <span className="max-w-[140px] text-right text-[11px] leading-snug text-muted">{output.note}</span>
            </div>
          ))}
        </div>
      </div>
      <span className="absolute top-3 left-3 rounded-full border border-white/40 bg-brand-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-white uppercase backdrop-blur">
        Illustrative workflow · fictional data
      </span>
    </div>
  );
}

export function AiAutomationHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={aiAutomationHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">
              {aiAutomationHero.eyebrow}
            </span>
            <Heading variant="display" className="max-w-[620px]">
              {headingText({ title: aiAutomationHero.title, accent: aiAutomationHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{aiAutomationHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={aiAutomationHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {aiAutomationHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={aiAutomationHero.secondaryCta.href} variant="outline" size="lg">
                {aiAutomationHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="m-0 text-[15px] text-muted">{aiAutomationHero.agencyNote}</p>
          </Reveal>

          <Reveal delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
