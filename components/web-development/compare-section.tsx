import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { compare } from "@/content/web-development";

export function CompareSection() {
  const { before, after } = compare;

  return (
    <Section id="compare" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={compare.intro} />

      <Reveal className="grid gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-[22px] border border-sand-300 bg-sand-100 p-7 grayscale">
          <span className="self-start rounded-full bg-sand-300 px-3 py-1 text-[13px] font-semibold text-muted">
            {before.label}
          </span>
          <Heading variant="h5" as="h3" className="text-muted">
            {before.business}
          </Heading>
          <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[15px] text-muted">
            {before.points.map((point) => (
              <li key={point} className="flex gap-2.5">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-muted" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4 rounded-[22px] border border-brand-700 bg-brand-900 p-7 text-white">
          <span className="self-start rounded-full bg-gold-400 px-3 py-1 text-[13px] font-semibold text-brand-900">
            {after.label}
          </span>
          <span className="text-[13px] font-bold tracking-[0.08em] text-gold-400 uppercase">{after.tag}</span>
          <Heading variant="h5" as="h3" className="text-white">
            {after.headline}
          </Heading>
          <p className="m-0 text-[15px] leading-relaxed text-brand-200">{after.description}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="#selector" variant="accent">
              {after.primaryCta}
            </ButtonLink>
            <ButtonLink href="#selector" variant="outline-light">
              {after.secondaryCta}
            </ButtonLink>
          </div>
          <div className="mt-2 flex flex-wrap gap-2">
            {after.annotations.map((note) => (
              <span key={note} className="rounded-full bg-white/10 px-3 py-1.5 text-[13px] text-brand-200">
                {note}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      <p className="m-0 text-[15px] text-muted">{compare.note}</p>
    </Section>
  );
}
