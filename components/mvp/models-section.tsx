import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { models } from "@/content/mvp";
import { cn } from "@/lib/cn";

export function ModelsSection() {
  return (
    <Section id="models" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={models.intro} />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-5">
        {models.items.map((item) => (
          <Reveal
            key={item.number}
            className={cn(
              "flex flex-col gap-3 rounded-[22px] border p-6",
              item.highlight ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white",
            )}
          >
            <span className={cn("font-mono text-[13px]", item.highlight ? "text-brand-200" : "text-brand-500")}>{item.number}</span>
            <Heading variant="h5" as="h3" className={item.highlight ? "text-white" : undefined}>
              {item.title}
            </Heading>
            <p className={cn("m-0 text-[14px] leading-relaxed", item.highlight ? "text-brand-100" : "text-muted")}>{item.text}</p>
            <span className={cn("text-[12px] font-semibold", item.highlight ? "text-brand-200" : "text-brand-500")}>{item.bestFor}</span>
            {item.linkLabel && item.linkHref && (
              <a href={item.linkHref} className={cn("text-[13px] font-semibold", item.highlight ? "text-white" : "text-brand-900")}>
                {item.linkLabel} →
              </a>
            )}
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
