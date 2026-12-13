"use client";

import { cn } from "@/lib/cn";
import { useInView } from "./reveal";

/** A line that draws itself from left to right when scrolled into view. */
export function DrawLine({ className }: { className?: string }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.4 });
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "origin-left transition-transform duration-[1600ms] ease-[cubic-bezier(0.6,0,0.2,1)] motion-reduce:transition-none",
        inView ? "scale-x-100" : "scale-x-0",
        className,
      )}
    />
  );
}
