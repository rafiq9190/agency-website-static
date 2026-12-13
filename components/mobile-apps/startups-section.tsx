import { ButtonLink } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { startups } from "@/content/mobile-apps";
import { cn } from "@/lib/cn";

export function StartupsSection() {
  return (
    <Section id="startups" tone="wash" containerClassName="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
      <Reveal className="flex flex-col gap-5">
        <Eyebrow>{startups.eyebrow}</Eyebrow>
        <Heading variant="h2">{startups.title}</Heading>
        <p className="m-0 text-[17px] leading-relaxed text-muted">{startups.description}</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={startups.primaryCta.href} size="lg" arrow className="font-bold">
            {startups.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={startups.secondaryCta.href} variant="outline" size="lg">
            {startups.secondaryCta.label}
          </ButtonLink>
        </div>
      </Reveal>

      <Reveal delay={120} className="flex flex-col gap-3">
        {startups.cards.map((card) => (
          <div
            key={card.title}
            className={cn(
              "flex flex-col gap-1.5 rounded-[18px] border p-5",
              card.highlight ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white",
            )}
          >
            <span className={cn("font-mono text-[11px] tracking-[0.08em] uppercase", card.highlight ? "text-brand-300" : "text-brand-500")}>
              {card.tag}
            </span>
            {card.href ? (
              <a href={card.href} className={cn("font-display text-base font-bold no-underline", card.highlight ? "text-white" : "text-brand-900")}>
                {card.title}
              </a>
            ) : (
              <b className={cn("font-display text-base font-bold", card.highlight ? "text-white" : "text-brand-900")}>{card.title}</b>
            )}
            <span className={cn("text-[14px] leading-relaxed", card.highlight ? "text-brand-200" : "text-muted")}>{card.text}</span>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
