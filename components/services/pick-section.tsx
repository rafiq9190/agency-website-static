import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { SectionIntro } from "@/components/ui/section-intro";
import { pick } from "@/content/services";

function PickCard({ problem, href, label, dark }: { problem: string; href: string; label: string; dark?: boolean }) {
  return (
    <Card as="a" href={href} interactive variant={dark ? "brand" : "light"} className="gap-5">
      <p className="m-0 text-lg leading-snug">“{problem}”</p>
      <span className={`mt-auto flex items-center gap-2 text-[15px] font-semibold ${dark ? "text-brand-200" : "text-brand-500"}`}>
        {label}
        <Icon name="arrowRight" size={16} className="transition-transform duration-200 group-hover:translate-x-1.5" />
      </span>
    </Card>
  );
}

export function PickSection() {
  return (
    <Section id="pick" tone="wash" containerClassName="flex flex-col gap-11">
      <SectionIntro intro={pick.intro} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-5">
        {pick.items.map((item, i) => (
          <Reveal key={item.href} delay={(i % 3) * 80}>
            <PickCard {...item} />
          </Reveal>
        ))}
        <Reveal delay={(pick.items.length % 3) * 80}>
          <PickCard {...pick.catchAll} dark />
        </Reveal>
      </div>
    </Section>
  );
}
