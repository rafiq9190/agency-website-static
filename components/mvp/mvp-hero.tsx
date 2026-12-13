import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { mvpHero } from "@/content/mvp";

function HeroVisual() {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/illustrations/mvp-hero.svg"
      alt=""
      width={640}
      height={480}
      className="mx-auto h-auto w-full max-w-[480px]"
    />
  );
}

export function MvpHero() {
  return (
    <section id="top" className="pt-10 pb-16">
      <Container className="flex flex-col gap-7">
        <Breadcrumb items={mvpHero.breadcrumb} />

        <div className="grid items-center gap-6 lg:grid-cols-[1.15fr_0.85fr]">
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

          <Reveal delay={120} className="hidden min-w-0 md:block">
            <HeroVisual />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
