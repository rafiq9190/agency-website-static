import { BulletList, Chip } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { Heading } from "@/components/ui/heading";
import { tech } from "@/content/web-development";
import { cn } from "@/lib/cn";

export function TechSection() {
  return (
    <Section id="tech" tone="dark" containerClassName="flex flex-col gap-12">
      <SectionIntro intro={tech.intro} tone="dark" />

      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {tech.platforms.map((platform, i) => (
          <Reveal
            key={platform.name}
            delay={i * 80}
            className={cn(
              "flex flex-col gap-3.5 rounded-[22px] border p-7",
              platform.featured ? "border-brand-300 bg-white/[0.06]" : "border-white/15",
            )}
          >
            <span className="font-mono text-[13px] text-brand-200">Platform</span>
            <Heading variant="h4" as="h3" className="text-white">
              {platform.name}
            </Heading>
            <p className="m-0 text-[15px] text-brand-100">
              <strong className="text-brand-300">Best for:</strong> {platform.bestFor}
            </p>
            <BulletList items={platform.points} tone="dark" />
          </Reveal>
        ))}
      </div>

      <Reveal className="flex flex-wrap items-center gap-2.5 border-t border-white/15 pt-7">
        <span className="mr-1.5 text-[15px] text-brand-200">{tech.everyBuildLabel}</span>
        {tech.everyBuild.map((item) => (
          <Chip key={item}>{item}</Chip>
        ))}
      </Reveal>
    </Section>
  );
}
