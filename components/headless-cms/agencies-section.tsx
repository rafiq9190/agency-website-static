import { ButtonLink } from "@/components/ui/button";
import { Heading, headingText } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/typography";
import { agencies } from "@/content/headless-cms";

export function AgenciesSection() {
  return (
    <Section id="agencies" tone="wash" containerClassName="flex flex-col gap-11">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <Reveal className="flex max-w-[640px] flex-col gap-4">
          <Eyebrow>{agencies.eyebrow}</Eyebrow>
          <Heading variant="h2">{headingText({ title: agencies.title })}</Heading>
          <p className="m-0 text-[17px] leading-relaxed text-muted">{agencies.description}</p>
        </Reveal>
        <ButtonLink href={agencies.cta.href} arrow>
          {agencies.cta.label}
        </ButtonLink>
      </div>

      <Reveal className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {agencies.items.map((item) => (
          <div key={item.number} className="flex flex-col gap-2 rounded-[18px] border border-sand-200 bg-white p-6">
            <span className="font-mono text-[13px] text-brand-500">{item.number}</span>
            <span className="font-display text-[15px] font-bold text-brand-900">{item.title}</span>
            <p className="m-0 text-[14px] leading-relaxed text-muted">{item.text}</p>
          </div>
        ))}
      </Reveal>

      <Reveal delay={60} className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-sand-300 bg-white px-6 py-4 text-[13px] font-semibold text-brand-900">
        {agencies.strip.map((s) => (
          <span key={s}>{s}</span>
        ))}
      </Reveal>
    </Section>
  );
}
