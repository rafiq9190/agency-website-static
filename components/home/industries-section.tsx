import { Card, CardFooter, CardTag } from "@/components/ui/card";
import { Heading } from "@/components/ui/heading";
import { BulletList } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { industries } from "@/content/home";

export function IndustriesSection() {
  return (
    <Section id="industries" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={industries.intro} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
        {industries.items.map((item, i) => (
          <Reveal key={item.tag} delay={(i % 3) * 80}>
            <Card as="a" href={industries.href} interactive>
              <CardTag>{item.tag}</CardTag>
              <Heading variant="h6" as="h3">
                {item.title}
              </Heading>
              <BulletList items={item.points} className="flex-1" />
              <CardFooter end={industries.linkLabel} />
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
