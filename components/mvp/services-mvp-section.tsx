import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { servicesMvp } from "@/content/mvp";

export function ServicesMvpSection() {
  return (
    <Section id="services-mvp" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={servicesMvp.intro} />

      <div className="flex flex-col">
        {servicesMvp.items.map((item) => (
          <details key={item.number} className="group border-b border-sand-300 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-4">
                <span className="font-mono text-[13px] text-brand-500">{item.number}</span>
                <span className="flex flex-col">
                  <Heading variant="h6" as="h3">
                    {item.title}
                  </Heading>
                  <span className="text-[14px] text-muted">{item.summary}</span>
                </span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-xl text-brand-400 transition-transform duration-200 group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-3 flex flex-col gap-2 pl-[52px]">
              <p className="m-0 text-[15px] leading-relaxed text-muted">{item.body}</p>
              <p className="m-0 text-[14px] text-brand-900">
                <b>You get</b> · {item.gets}
              </p>
              {item.linkLabel && item.linkHref && (
                <a href={item.linkHref} className="text-[14px] font-semibold text-brand-900">
                  See {item.linkLabel} →
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
