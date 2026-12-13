import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { mvpHero } from "@/content/mvp";
import { cn } from "@/lib/cn";

function HeroVisual() {
  const { visual } = mvpHero;

  return (
    <div className="relative">
      <div className="flex flex-col gap-4 rounded-[28px] border-[1.5px] border-sand-200 bg-white p-6 shadow-[0_40px_90px_rgb(11_70_80/0.18)]">
        <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{visual.backlogLabel}</span>
        <div className="flex flex-wrap gap-2">
          {visual.backlog.map((item) => (
            <span
              key={item.text}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[12px]",
                item.keep ? "border-brand-900 bg-brand-900 font-semibold text-white" : "border-sand-300 text-muted line-through",
              )}
            >
              {item.text}
            </span>
          ))}
        </div>

        <div className="overflow-hidden rounded-[18px] border border-sand-200">
          <div className="flex items-center justify-between bg-brand-900 px-4 py-2.5 text-white">
            <b className="font-display text-sm font-bold">{visual.product.name}</b>
            <span className="font-mono text-[11px] text-brand-200">{visual.product.tag}</span>
          </div>
          <div className="flex flex-wrap gap-2 bg-sand-50 p-4">
            {visual.product.modules.map((m) => (
              <span key={m} className="rounded-lg border border-sand-200 bg-white px-3 py-2 text-[13px] font-semibold text-brand-900">
                {m}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 border-t border-sand-200 px-4 py-2.5">
            <span aria-hidden="true" className="size-2 rounded-full bg-success-700" />
            <span className="font-mono text-[11px] text-muted">{visual.product.usersNote}</span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] tracking-[0.08em] text-brand-500 uppercase">{visual.roadmapLabel}</span>
          <div className="flex flex-wrap gap-2">
            {visual.roadmap.map((item) => (
              <span key={item} className="rounded-full border border-sand-300 px-3 py-1.5 text-[12px] text-muted">
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-sand-200 pt-3 font-mono text-[11px] text-muted">
          {visual.steps.map((step, i) => (
            <span key={step} className={cn(i === 2 && "font-semibold text-brand-900")}>
              {step}
            </span>
          ))}
        </div>
      </div>
      <span className="absolute top-3 right-3 rounded-full border border-white/40 bg-brand-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.08em] text-white uppercase backdrop-blur">
        {visual.tag}
      </span>
    </div>
  );
}

export function MvpHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={mvpHero.breadcrumb} />

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="flex flex-col gap-5">
            <span className="text-[13px] font-semibold tracking-[0.08em] text-brand-500 uppercase">{mvpHero.eyebrow}</span>
            <Heading variant="display" className="max-w-[560px]">
              {headingText({ title: mvpHero.title, accent: mvpHero.titleAccent })}
            </Heading>
            <p className="m-0 max-w-[520px] text-[19px] leading-relaxed text-muted">{mvpHero.description}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={mvpHero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {mvpHero.primaryCta.label}
              </ButtonLink>
              <ButtonLink href={mvpHero.secondaryCta.href} variant="outline" size="lg">
                {mvpHero.secondaryCta.label}
              </ButtonLink>
            </div>
            <p className="m-0 text-[15px] text-muted">
              An agency? <a href="/agency-partnerships" className="font-semibold text-brand-900">Build MVPs for your startup clients →</a>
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
