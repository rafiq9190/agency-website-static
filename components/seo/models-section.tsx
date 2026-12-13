import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { models } from "@/content/seo";
import { cn } from "@/lib/cn";

export function ModelsSection() {
  return (
    <Section id="models" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={models.intro} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {models.items.map((model, i) => (
          <Reveal
            key={model.title}
            delay={i * 60}
            className={cn(
              "flex flex-col gap-3 rounded-[22px] border p-7",
              model.highlight ? "border-brand-900 bg-brand-900 text-white" : "border-sand-300 bg-white",
            )}
          >
            <span className={cn("font-mono text-[13px]", model.highlight ? "text-brand-300" : "text-brand-500")}>{model.number}</span>
            <Heading variant="h6" as="h3" className={model.highlight ? "text-white" : undefined}>
              {model.title}
            </Heading>
            <p className={cn("m-0 text-[14px] leading-relaxed", model.highlight ? "text-brand-200" : "text-muted")}>{model.text}</p>
            <span className={cn("mt-auto text-[13px] font-semibold", model.highlight ? "text-gold-400" : "text-brand-500")}>
              Best for: {model.bestFor}
            </span>
          </Reveal>
        ))}
      </div>

      <p className="m-0 text-[15px] leading-relaxed text-muted">
        <b className="text-brand-900">What we don&rsquo;t do:</b> {models.honest}
      </p>
    </Section>
  );
}
