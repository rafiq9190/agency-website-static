"use client";

import { AuditDrawerButton } from "@/components/audit/audit-drawer";
import { ParticleSlot } from "@/components/particles/particle-field";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon, Stars } from "@/components/ui/icons";
import { Heading } from "@/components/ui/heading";
import { Chip } from "@/components/ui/lists";
import { SerifAccent } from "@/components/ui/typography";
import { cn } from "@/lib/cn";
import { hero } from "@/content/home";
import { usePageReady } from "./use-page-ready";

const WORD_DELAY_MS = 50;

/**
 * Splits text into words that rise in one after another once `play` is true.
 * Before that, words sit invisible in place so the layout never shifts when
 * the entrance kicks in.
 */
function RisingWords({ text, startDelay = 0, play }: { text: string; startDelay?: number; play: boolean }) {
  const words = text.split(" ");
  return words.map((word, i) => (
    <span key={`${word}-${i}`}>
      <span
        className={cn("inline-block", play ? "animate-rise" : "opacity-0")}
        style={play ? { animationDelay: `${startDelay + i * WORD_DELAY_MS}ms` } : undefined}
      >
        {word}
      </span>{" "}
    </span>
  ));
}

/** Last phrase of the headline, with a hand-drawn underline under its final word. */
function UnderlinedAccent({ text, startDelay, play }: { text: string; startDelay: number; play: boolean }) {
  const words = text.split(" ");
  const lastWord = words.pop() ?? "";
  return (
    <SerifAccent className="block text-[1.08em] tracking-[-0.01em] text-brand-400">
      <RisingWords text={words.join(" ")} startDelay={startDelay} play={play} />
      <span
        className={cn("relative inline-block", play ? "animate-rise" : "opacity-0")}
        style={play ? { animationDelay: `${startDelay + words.length * WORD_DELAY_MS}ms` } : undefined}
      >
        {lastWord}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 14"
          preserveAspectRatio="none"
          className="absolute -bottom-1.5 left-0 h-3.5 w-full overflow-visible"
        >
          <path
            pathLength={1}
            d="M3 10 C 45 3, 110 2, 197 8"
            fill="none"
            strokeWidth={4}
            strokeLinecap="round"
            className={cn(
              "stroke-gold-400 [stroke-dasharray:1]",
              play ? "animate-draw" : "[stroke-dashoffset:1] opacity-0",
            )}
          />
        </svg>
      </span>
    </SerifAccent>
  );
}

export function Hero() {
  const headlineWords = hero.headline.split(" ").length;
  const ready = usePageReady();

  return (
    <section id="top" className="pb-16 pt-10">
      <Container className="flex flex-col gap-7">
        <ParticleSlot id="hero" className="h-40 sm:h-56 lg:h-[280px]" />

        <span className="inline-flex items-center gap-2.5 self-start rounded-full bg-brand-900 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.1em] text-white">
          <span className="inline-block size-2 animate-dot-pulse rounded-full bg-gold-400" />
          {hero.badge}
        </span>

        <Heading variant="display" className="max-w-[1000px]">
          <RisingWords text={hero.headline} startDelay={50} play={ready} />
          <UnderlinedAccent
            text={hero.headlineAccent}
            startDelay={50 + headlineWords * WORD_DELAY_MS + 100}
            play={ready}
          />
        </Heading>

        <div className="flex flex-wrap items-end justify-between gap-8 border-t border-sand-300 pt-7">
          <div className="flex max-w-[600px] flex-col gap-[18px]">
            <p className="m-0 text-[19px] leading-relaxed text-muted">{hero.description}</p>
            <div className="flex flex-wrap gap-2">
              {hero.chips.map((chip) => (
                <Chip key={chip}>{chip}</Chip>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start gap-3">
            <div className="flex flex-wrap gap-3">
              <AuditDrawerButton href={hero.primaryCta.href} size="lg" pulse arrow className="font-bold">
                {hero.primaryCta.label}
              </AuditDrawerButton>
              <ButtonLink href={hero.secondaryCta.href} variant="outline" size="lg">
                {hero.secondaryCta.label}
              </ButtonLink>
            </div>
            <SerifAccent className="text-[17px] text-muted">{hero.reassurance}</SerifAccent>
          </div>
        </div>

        <ul className="m-0 mt-2 grid list-none grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-3 p-0">
          {hero.trust.map((item) => (
            <li
              key={item.strong}
              className="flex items-center gap-3 rounded-[14px] border border-sand-200 bg-white px-4 py-3.5 text-[15px] text-muted"
            >
              {item.kind === "rating" ? (
                <Stars />
              ) : (
                <Icon name="check" size={18} strokeWidth={3} className="shrink-0 text-success-700" />
              )}
              <span>
                <strong className="text-brand-900">{item.strong}</strong> {item.text}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
