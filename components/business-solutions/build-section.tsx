import { CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { build } from "@/content/business-solutions";
import { cn } from "@/lib/cn";

export function BuildSection() {
  return (
    <Section id="build" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={build.intro} />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {build.tiles.map((tile) => (
          <Reveal
            key={tile.n}
            className={cn(
              "flex flex-col gap-3 rounded-[22px] border border-sand-300 bg-white p-7",
              tile.wide && "sm:col-span-2 lg:col-span-4",
            )}
          >
            <CardTag>{tile.n} · {tile.label}</CardTag>
            <Heading variant={tile.wide ? "h4" : "h6"} as="h3">
              {tile.title}
            </Heading>
            <p className="m-0 text-[15px] leading-relaxed text-muted">{tile.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
