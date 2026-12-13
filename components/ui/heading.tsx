import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Every heading size on the site lives here. To change how all section titles
 * look, change one line below.
 *
 *   variant  | size                     | used for
 *   ---------|--------------------------|-----------------------------------------
 *   display  | 38 → 68px (fluid)        | the hero headline, once per page
 *   h1       | 36 → 60px (fluid)        | page titles, big closing call-to-action
 *   h2       | 32 → 50px (fluid)        | section titles
 *   h3       | 30 → 44px (fluid)        | smaller section titles (FAQ, report)
 *   h4       | 28px                     | feature-card and promo titles
 *   h5       | 24px                     | card titles: services, steps, plans, forms
 *   h6       | 20px                     | small card titles, list titles, questions
 *   label    | 15px                     | footer column titles and similar
 */
export const headingVariants = {
  display: "text-[clamp(38px,5.2vw,68px)] font-extrabold leading-[1.06] tracking-[-0.025em]",
  h1: "text-[clamp(36px,4.6vw,60px)] font-extrabold leading-[1.05] tracking-[-0.025em]",
  h2: "text-[clamp(32px,3.8vw,50px)] font-extrabold leading-[1.08] tracking-[-0.02em]",
  h3: "text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.08] tracking-[-0.02em]",
  h4: "text-[28px] font-bold leading-tight",
  h5: "text-2xl font-bold leading-tight",
  h6: "text-xl font-bold leading-snug",
  label: "text-[15px] font-bold leading-snug",
} as const;

export type HeadingVariant = keyof typeof headingVariants;
type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span";

/** The HTML tag each variant renders as unless `as` says otherwise. */
const defaultTag: Record<HeadingVariant, HeadingTag> = {
  display: "h1",
  h1: "h1",
  h2: "h2",
  h3: "h3",
  h4: "h4",
  h5: "h5",
  h6: "h6",
  label: "h4",
};

export type HeadingProps = Omit<ComponentPropsWithoutRef<"h2">, "children"> & {
  /** Visual size. Defaults to "h2". */
  variant?: HeadingVariant;
  /**
   * HTML tag, when it should differ from the look. Keep the page outline
   * correct: one h1 per page, then h2 for sections, h3 inside them, etc.
   * e.g. a card title inside a section: variant="h5" as="h3".
   */
  as?: HeadingTag;
  children: ReactNode;
  /** Extra classes; they override the variant's defaults (e.g. "text-white", "max-w-xl"). */
  className?: string;
};

/**
 * Site heading.
 *
 * @example
 * <Heading variant="h2">
 *   Five services. <HeadingAccent>One goal:</HeadingAccent> more customers.
 * </Heading>
 * <Heading variant="h5" as="h3" className="text-white">Card title</Heading>
 */
export function Heading({ variant = "h2", as, className, children, ...props }: HeadingProps) {
  const Tag = as ?? defaultTag[variant];
  return (
    <Tag className={cn("m-0 font-display", headingVariants[variant], className)} {...props}>
      {children}
    </Tag>
  );
}

/** The italic serif phrase used inside headings. */
export function HeadingAccent({ className, ...props }: ComponentPropsWithoutRef<"span">) {
  return <span className={cn("font-serif font-normal italic", className)} {...props} />;
}

/**
 * Builds the common "title + accent + end" heading from content data
 * ({ title, titleAccent, titleEnd }).
 */
export function headingText({ title, accent, end, accentClassName }: { title: string; accent?: string; end?: string; accentClassName?: string }) {
  return (
    <>
      {title}
      {accent && (
        <>
          {" "}
          <HeadingAccent className={accentClassName}>{accent}</HeadingAccent>
        </>
      )}
      {end && <> {end}</>}
    </>
  );
}
