import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { Eyebrow, Lead } from "@/components/ui/typography";
import { Heading, headingText } from "@/components/ui/heading";
import { tech } from "@/content/ai-automation";
import { cn } from "@/lib/cn";

export function TechSection() {
  return (
    <Section id="tech" tone="dark" containerClassName="grid gap-16 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
      <Reveal className="flex flex-col gap-4 lg:sticky lg:top-28">
        <Eyebrow tone="dark">{tech.intro.eyebrow}</Eyebrow>
        <Heading variant="h2">{headingText({ title: tech.intro.title })}</Heading>
        <Lead tone="dark" className="text-[17px]">
          {tech.intro.description}
        </Lead>
        <p className="m-0 text-[14px] text-brand-300">{tech.intro.note}</p>
      </Reveal>

      <ol className="m-0 flex list-none flex-col gap-0 p-0">
        {tech.layers.map((layer, i) => (
          <Reveal
            as="li"
            key={layer.name}
            delay={i * 70}
            className={cn(
              "grid gap-5 border-t border-white/15 py-7 sm:grid-cols-[80px_1fr]",
              layer.ai && "rounded-2xl border-0 bg-white/[0.06] px-5",
            )}
          >
            <span className="font-mono text-[13px] text-brand-300">{layer.number}</span>
            <div className="flex flex-col gap-2.5">
              <h3 className="m-0 font-display text-lg font-bold text-white">{layer.name}</h3>
              <p className="m-0 text-[15px] leading-relaxed text-brand-200">{layer.text}</p>
              <div className="flex flex-wrap gap-2">
                {layer.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/20 px-3 py-1 text-[12px] text-brand-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
