import type { ReactNode } from "react";
import type { SectionIntro as SectionIntroData } from "@/content/home";
import { cn } from "@/lib/cn";
import { Reveal } from "./reveal";
import { Heading, headingText } from "./heading";
import { Eyebrow, Lead, type Tone } from "./typography";

/**
 * Eyebrow + heading (+ description) block that opens most sections.
 * Pass `aside` to put something (e.g. a particle slot) on the right instead
 * of the description.
 */
export function SectionIntro({
  intro,
  tone = "light",
  variant = "h2",
  aside,
  className,
}: {
  intro: SectionIntroData;
  tone?: Tone;
  variant?: "h2" | "h3";
  aside?: ReactNode;
  className?: string;
}) {
  const hasAside = Boolean(aside);
  const heading = (
    <div className="flex max-w-[720px] flex-col gap-3.5">
      <Eyebrow tone={tone}>{intro.eyebrow}</Eyebrow>
      <Heading variant={variant}>{headingText({ title: intro.title, accent: intro.titleAccent, end: intro.titleEnd })}</Heading>
    </div>
  );

  if (!intro.description && !aside) {
    return <Reveal>{heading}</Reveal>;
  }

  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-6", hasAside && "items-center", className)}>
      <Reveal className={cn(hasAside && "flex-[1_1_520px]")}>{heading}</Reveal>
      {aside ?? (
        <Reveal className="max-w-[380px]">
          <Lead tone={tone}>{intro.description}</Lead>
        </Reveal>
      )}
    </div>
  );
}
