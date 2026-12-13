import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { mobileAppsHero } from "@/content/mobile-apps";

function HeroVisual() {
  const { visual } = mobileAppsHero;

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[32px] border-[6px] border-brand-900 bg-white shadow-[0_40px_90px_rgb(11_70_80/0.18)]">
        <div className="flex items-center justify-between bg-brand-900 px-4 py-2 text-[11px] text-white">
          <span>9:41</span>
          <span>● ● ●</span>
        </div>
        <div className="flex flex-col gap-3 p-4">
          <span className="text-[15px] font-semibold text-brand-900">{visual.screen.greeting}</span>
          <b className="font-display text-lg font-bold text-brand-900">{visual.screen.question}</b>
          <div className="grid grid-cols-2 gap-2">
            {visual.screen.options.map((opt) => (
              <span key={opt} className="rounded-lg bg-sand-100 px-2.5 py-2 text-center text-[13px] text-brand-900">
                {opt}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-lg border border-sand-200 px-3 py-2 text-[12px]">
            <span className="text-muted">Next visit</span>
            <b className="text-brand-900">{visual.screen.next}</b>
          </div>
          <span className="self-start rounded-full bg-brand-900 px-4 py-2 text-[12px] font-semibold text-white">{visual.screen.cta}</span>
        </div>
        <div className="flex flex-col gap-1.5 border-t border-sand-200 bg-brand-100 p-4">
          {visual.flow.map((f) => (
            <div key={f.label} className="flex items-center justify-between text-[11px]">
              <span className="font-mono text-brand-500 uppercase">{f.label}</span>
              <span className="text-brand-900">{f.text}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="m-0 mt-3 text-center text-[13px] text-muted">{visual.note}</p>
      <span className="absolute top-3 right-3 rounded-full border border-white/40 bg-brand-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-white uppercase backdrop-blur">
        {visual.tag}
      </span>
    </div>
  );
}

export function MobileAppsHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={mobileAppsHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">{mobileAppsHero.eyebrow}</span>
            <Heading variant="display" className="max-w-[560px]">
              {headingText({ title: mobileAppsHero.title, accent: mobileAppsHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{mobileAppsHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={mobileAppsHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {mobileAppsHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={mobileAppsHero.secondaryCta.href} variant="outline" size="lg">
                {mobileAppsHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="m-0 text-[15px] text-muted">
              An agency? <a href="/services" className="font-semibold text-brand-900">Add apps to your client offering →</a>
            </p>
          </Reveal>

          <Reveal delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
