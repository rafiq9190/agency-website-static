import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icons";

export type ButtonVariant = "primary" | "accent" | "outline" | "outline-light";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold no-underline transition-[background-color,color,transform,box-shadow] duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-400 cursor-pointer";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-900 text-white hover:bg-gold-400 hover:text-brand-900 hover:shadow-[0_10px_24px_rgb(255_194_61/0.35)]",
  accent: "bg-gold-400 text-brand-900 font-bold hover:shadow-[0_10px_24px_rgb(255_194_61/0.35)]",
  outline: "border-[1.5px] border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white",
  "outline-light": "border-[1.5px] border-white/70 text-white hover:bg-white hover:text-brand-900",
};

const sizes: Record<ButtonSize, string> = {
  sm: "min-h-[46px] px-5 text-[15px]",
  md: "min-h-[50px] px-[22px] text-base",
  lg: "min-h-[54px] px-[26px] text-base",
  xl: "min-h-14 px-7 text-[17px]",
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Adds the soft gold attention ring. */
  pulse?: boolean;
  /** Shows a trailing arrow. */
  arrow?: boolean;
  fullWidth?: boolean;
};

export function buttonClasses({ variant = "primary", size = "md", pulse, fullWidth }: StyleProps = {}) {
  return cn(base, variants[variant], sizes[size], pulse && "animate-cta-pulse", fullWidth && "w-full");
}

function Arrow() {
  return <Icon name="arrowRight" size={18} />;
}

/** A link styled as a button. */
export function ButtonLink({
  variant,
  size,
  pulse,
  arrow,
  fullWidth,
  className,
  children,
  ...props
}: ComponentPropsWithoutRef<"a"> & StyleProps) {
  return (
    <a className={cn(buttonClasses({ variant, size, pulse, fullWidth }), className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </a>
  );
}

/** A real <button> with the same styles. */
export function Button({
  variant,
  size,
  pulse,
  arrow,
  fullWidth,
  className,
  children,
  type = "button",
  ...props
}: ComponentPropsWithoutRef<"button"> & StyleProps) {
  return (
    <button type={type} className={cn(buttonClasses({ variant, size, pulse, fullWidth }), "border-0 font-[inherit]", className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
