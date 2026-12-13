import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { types } from "@/content/mobile-apps";

export function TypesSection() {
  return (
    <Section id="types" tone="wash" containerClassName="grid gap-12 lg:grid-cols-[0.8fr_1.5fr] lg:items-start">
      <div className="lg:sticky lg:top-28">
        <SectionIntro intro={types.intro} />
      </div>
      <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2">
        {types.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 50} className="flex flex-col gap-1.5 rounded-[18px] border border-sand-300 bg-white p-6">
            <b className="font-display text-base font-bold text-brand-900">{item.title}</b>
            <span className="text-[14px] leading-relaxed text-muted">
              {item.text}
              {item.linkLabel && item.linkHref && (
                <>
                  {" "}
                  <a href={item.linkHref} className="font-semibold text-brand-900">
                    {item.linkLabel}
                  </a>
                </>
              )}
            </span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
