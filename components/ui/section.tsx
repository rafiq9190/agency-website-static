import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./container";

export type SectionTone = "cream" | "wash" | "dark";

const tones: Record<SectionTone, string> = {
  cream: "bg-cream text-brand-900",
  wash: "bg-brand-100 text-brand-900",
  dark: "bg-brand-900 text-white",
};

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  tone?: SectionTone;
  /** Classes for the inner Container. */
  containerClassName?: string;
};

/**
 * A full-width page band with consistent vertical rhythm.
 * Dark sections are marked with `data-particle-dark` so the particle layer
 * switches to its light palette over them.
 */
export function Section({ tone = "cream", className, containerClassName, children, ...props }: SectionProps) {
  return (
    <section
      data-particle-dark={tone === "dark" ? "" : undefined}
      className={cn("py-20 md:py-[120px]", tones[tone], className)}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
