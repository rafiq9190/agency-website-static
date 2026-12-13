"use client";

import { useEffect, useRef, useState, type ElementType, type ComponentPropsWithoutRef, type RefObject } from "react";
import { cn } from "@/lib/cn";

/**
 * Returns true once the element has scrolled into view (and stays true).
 */
export function useInView<T extends Element>(options: IntersectionObserverInit = { threshold: 0.15 }) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setInView(true);
        observer.disconnect();
      }
    }, options);
    observer.observe(el);
    return () => observer.disconnect();
    // Options are treated as static for the lifetime of the element.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return [ref as RefObject<T>, inView] as const;
}

type RevealProps<T extends ElementType> = {
  as?: T;
  /** Delay in ms, for staggering items in a grid. */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as">;

/** Fades and lifts its content in when it scrolls into view. */
export function Reveal<T extends ElementType = "div">({ as, delay = 0, className, style, ...props }: RevealProps<T>) {
  const Tag = (as ?? "div") as ElementType;
  const [ref, inView] = useInView<HTMLElement>();

  return (
    <Tag
      ref={ref}
      className={cn(
        "transition-[opacity,translate] duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none",
        inView ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100",
        className,
      )}
      style={delay ? { transitionDelay: `${delay}ms`, ...style } : style}
      {...props}
    />
  );
}
