"use client";

import { useEffect } from "react";
import { useParticleSlot } from "@/components/particles/particle-field";
import { cn } from "@/lib/cn";

const INTERVAL_MS = 3200;

/**
 * Rotating pain points. The current index is shared with the "pain" particle
 * slot so the shape beside it changes with each point.
 */
export function PainCarousel({ points }: { points: string[] }) {
  const [index, setIndex] = useParticleSlot("pain");

  useEffect(() => {
    const timer = setInterval(() => setIndex((index + 1) % points.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [index, points.length, setIndex]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      <div className="min-h-24 border-l-[3px] border-gold-400 py-1 pl-[22px]" aria-live="polite">
        <p key={index} className="m-0 animate-fade-in-up text-[22px] leading-[1.45] text-white">
          {points[index]}
        </p>
      </div>

      <div className="flex items-center gap-4">
        <span className="font-mono text-sm text-brand-200">
          {pad(index + 1)} / {pad(points.length)}
        </span>
        <div className="flex gap-1.5">
          {points.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Show point ${i + 1}`}
              aria-current={i === index}
              className="flex size-11 cursor-pointer items-center border-0 bg-transparent p-0"
            >
              <span className={cn("block h-1 w-11 rounded-sm transition-colors", i <= index ? "bg-gold-400" : "bg-brand-600")} />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
