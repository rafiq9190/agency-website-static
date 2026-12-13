import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./icons";
import type { Tone } from "./typography";

/** Dotted bullet list used in cards, steps and plans. */
export function BulletList({ items, tone = "light", className }: { items: string[]; tone?: Tone; className?: string }) {
  return (
    <ul
      className={cn(
        "m-0 flex list-none flex-col gap-[9px] p-0 text-[15px] leading-normal",
        tone === "dark" ? "text-brand-200" : "text-muted",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <span
            aria-hidden="true"
            className={cn("mt-2 size-1.5 shrink-0 rounded-full", tone === "dark" ? "bg-gold-400" : "bg-brand-400")}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A row with a check mark in front. */
export function CheckItem({ children, tone = "light", className }: { children: ReactNode; tone?: Tone; className?: string }) {
  return (
    <li className={cn("flex items-start gap-3", className)}>
      <Icon name="check" size={18} strokeWidth={3} className={cn("mt-0.5 shrink-0", tone === "dark" ? "text-success-300" : "text-success-700")} />
      <span>{children}</span>
    </li>
  );
}

/** Label/value row with a hairline divider, used in reports and case studies. */
export function DataRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-3 border-b border-sand-100 py-2.5 text-[15px] text-muted">
      <span>{label}</span>
      <strong className="text-right text-brand-900">{value}</strong>
    </div>
  );
}

/** Small pill tag. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-sand-300 bg-white px-3.5 py-[7px] text-sm font-semibold text-brand-900">
      {children}
    </span>
  );
}
