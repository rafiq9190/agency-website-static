import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Tone = "light" | "dark";

/** Italic serif text, for accents outside headings (inside headings use HeadingAccent). */
export { HeadingAccent as SerifAccent } from "./heading";

/** Small italic label above a section heading. */
export function Eyebrow({
  tone = "light",
  rule = false,
  className,
  children,
}: {
  tone?: Tone;
  /** Adds a short gold rule before the text. */
  rule?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <p
      className={cn(
        "m-0 flex items-center gap-3 font-serif text-xl italic",
        tone === "dark" ? "text-brand-300" : "text-brand-500",
        className,
      )}
    >
      {rule && <span aria-hidden="true" className="inline-block h-[1.5px] w-8 bg-gold-400" />}
      {children}
    </p>
  );
}

/** Body paragraph in the muted tone used across the site. */
export function Lead({ tone = "light", className, ...props }: ComponentPropsWithoutRef<"p"> & { tone?: Tone }) {
  return (
    <p
      className={cn("m-0 text-[17px] leading-relaxed", tone === "dark" ? "text-brand-200" : "text-muted", className)}
      {...props}
    />
  );
}
