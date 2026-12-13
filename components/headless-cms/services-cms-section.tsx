import { Icon } from "@/components/ui/icons";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { servicesCms } from "@/content/headless-cms";

export function ServicesCmsSection() {
  return (
    <Section id="services-cms" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={servicesCms.intro} />

      <div className="flex flex-col">
        {servicesCms.items.map((spec, i) => (
          <Reveal as="div" key={spec.title} delay={i * 50}>
            <details className="group border-b border-sand-200 py-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[13px] text-brand-500">{spec.number}</span>
                  <div className="flex flex-col gap-1">
                    <Heading variant="h6" as="h3">
                      {spec.title}
                    </Heading>
                    <span className="text-[14px] text-muted">{spec.summary}</span>
                  </div>
                </div>
                <Icon name="plus" size={22} className="mt-1 shrink-0 text-brand-400 transition-transform duration-200 group-open:rotate-45" />
              </summary>
              <div className="mt-3 flex flex-col gap-3 pl-0 sm:pl-9">
                <p className="m-0 text-[15px] leading-relaxed text-muted">
                  {spec.body}
                  {spec.linkLabel && spec.linkHref && (
                    <>
                      {" "}
                      See also{" "}
                      <a href={spec.linkHref} className="font-semibold text-brand-900">
                        {spec.linkLabel}
                      </a>
                      .
                    </>
                  )}
                </p>
                <dl className="m-0 flex flex-wrap gap-x-2 gap-y-1 text-[14px]">
                  <dt className="font-semibold text-brand-900">You get</dt>
                  <dd className="m-0 text-muted">{spec.gets}</dd>
                </dl>
              </div>
            </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
