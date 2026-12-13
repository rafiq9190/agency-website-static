import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icons";
import { BulletList, CheckItem } from "@/components/ui/lists";
import { Reveal } from "@/components/ui/reveal";
import { Section, type SectionTone } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Eyebrow } from "@/components/ui/typography";
import type { ServiceDetail } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

export function ServiceDetailSection({
  service,
  tone,
  reverse,
}: {
  service: ServiceDetail;
  tone: SectionTone;
  reverse?: boolean;
}) {
  const dark = tone === "dark";

  return (
    <Section
      id={service.id}
      tone={tone}
      containerClassName={cn("flex flex-wrap items-center gap-14", reverse && "flex-row-reverse")}
    >
      <Reveal className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
        <span
          className={cn(
            "flex size-[52px] items-center justify-center rounded-[14px]",
            dark ? "bg-white/10 text-brand-300" : "bg-brand-100 text-brand-400",
          )}
        >
          <Icon name={service.icon} size={26} />
        </span>
        <Eyebrow tone={dark ? "dark" : "light"}>{service.tag}</Eyebrow>
        <Heading variant="h3" as="h2">
          {service.headline}
        </Heading>
        <p className={cn("m-0 text-[17px] leading-relaxed", dark ? "text-brand-200" : "text-muted")}>{service.description}</p>
        <Heading variant="h6" as="h3" className="mt-1">
          What&apos;s included
        </Heading>
        <ul className="m-0 flex flex-col gap-2.5 p-0 text-base">
          {service.features.map((feature) => (
            <CheckItem key={feature} tone={dark ? "dark" : "light"}>
              {feature}
            </CheckItem>
          ))}
        </ul>
        <div className="mt-2 flex flex-wrap items-center gap-4">
          <ButtonLink href={site.primaryCta.href} arrow variant={dark ? "accent" : "primary"}>
            {site.primaryCta.label}
          </ButtonLink>
          <span className="text-base font-semibold">{service.price}</span>
        </div>
      </Reveal>

      <Reveal delay={120} className="min-w-0 flex-[1_1_380px]">
        <Card variant={dark ? "dark" : "light"} className="gap-5">
          <span
            className={cn(
              "flex size-20 items-center justify-center rounded-[20px]",
              dark ? "bg-brand-900 text-brand-300" : "bg-brand-100 text-brand-400",
            )}
          >
            <Icon name={service.icon} size={40} />
          </span>
          <div
            className={cn(
              "flex flex-col gap-3.5 border-t pt-5",
              dark ? "border-brand-700" : "border-sand-100",
            )}
          >
            <Heading variant="h6" as="h3">
              Good fit if
            </Heading>
            <BulletList items={service.goodFit} tone={dark ? "dark" : "light"} />
          </div>
        </Card>
      </Reveal>
    </Section>
  );
}
