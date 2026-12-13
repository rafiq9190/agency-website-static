import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icons";

export type CardVariant = "light" | "dark" | "brand";

const variants: Record<CardVariant, string> = {
  light: "border-[1.5px] border-sand-200 bg-white text-brand-900",
  dark: "border border-brand-700 bg-brand-800 text-white",
  brand: "border-[1.5px] border-brand-900 bg-brand-900 text-white",
};

const paddings = {
  md: "p-7 md:p-[30px]",
  lg: "p-8",
} as const;

const interactive =
  "transition-[translate,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] hover:-translate-y-2 hover:border-brand-400 hover:shadow-[0_18px_40px_rgb(11_70_80/0.12)]";

type CardProps<T extends ElementType> = {
  as?: T;
  variant?: CardVariant;
  /** Lift-on-hover effect, for cards that are links. */
  interactive?: boolean;
  padding?: keyof typeof paddings;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Rounded surface used for services, steps, plans and results. */
export function Card<T extends ElementType = "div">({ as, variant = "light", interactive: isInteractive, padding = "md", className, ...props }: CardProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  return (
    <Tag
      className={cn(
        "group box-border flex h-full flex-col gap-3.5 rounded-[22px] no-underline",
        variants[variant],
        paddings[padding],
        isInteractive && interactive,
        className,
      )}
      {...props}
    />
  );
}

const tagTones = {
  brand: "text-brand-500",
  muted: "text-muted",
  light: "text-brand-300",
} as const;

/** Small uppercase label at the top of a card. */
export function CardTag({ tone = "brand", children }: { tone?: keyof typeof tagTones; children: ReactNode }) {
  return <span className={cn("text-[13px] font-semibold uppercase tracking-[0.08em]", tagTones[tone])}>{children}</span>;
}

/** Card footer with a "Learn more →" style link label that nudges on hover. */
export function CardFooter({ start, end }: { start?: ReactNode; end: ReactNode }) {
  return (
    <span className="mt-1 flex items-center justify-between gap-3 border-t border-sand-100 pt-3.5 text-[15px] font-semibold">
      <span>{start}</span>
      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
        {end}
        <Icon name="arrowRight" size={16} className="transition-transform duration-200 group-hover:translate-x-1.5" />
      </span>
    </span>
  );
}
