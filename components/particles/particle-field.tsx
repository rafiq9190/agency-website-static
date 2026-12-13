"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createParticleScene, type SlotConfig } from "@/lib/particles/engine";
import { cn } from "@/lib/cn";

type ParticleContextValue = {
  indices: Record<string, number>;
  setIndex: (id: string, index: number) => void;
};

const ParticleContext = createContext<ParticleContextValue | null>(null);

/**
 * Current shape index for a slot, plus a setter.
 * - For `sync` slots, call the setter to choose which shape is shown.
 * - For interval slots, read the index to follow the automatic morphs.
 */
export function useParticleSlot(id: string) {
  const ctx = useContext(ParticleContext);
  if (!ctx) throw new Error("useParticleSlot must be used inside <ParticleField>");
  const { indices, setIndex } = ctx;
  const set = useCallback((i: number) => setIndex(id, i), [id, setIndex]);
  return [indices[id] ?? 0, set] as const;
}

/**
 * Wraps the page and paints the particle canvas behind the content.
 * `slots` is created by the caller (see components/home/particle-slots.ts) so
 * this component knows nothing about specific shapes or sections.
 */
export function ParticleField({
  slots,
  children,
  className,
}: {
  slots: () => Record<string, SlotConfig>;
  children: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [indices, setIndices] = useState<Record<string, number>>({});
  const indicesRef = useRef(indices);
  const slotsRef = useRef(slots);

  useEffect(() => {
    indicesRef.current = indices;
  }, [indices]);

  const setIndex = useCallback((id: string, index: number) => {
    setIndices((prev) => (prev[id] === index ? prev : { ...prev, [id]: index }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const root = rootRef.current;
    if (!canvas || !root) return;
    return createParticleScene({
      canvas,
      root,
      slots: slotsRef.current(),
      getIndex: (id) => indicesRef.current[id] ?? 0,
      onMorph: setIndex,
    });
  }, [setIndex]);

  const value = useMemo(() => ({ indices, setIndex }), [indices, setIndex]);

  return (
    <ParticleContext.Provider value={value}>
      <div ref={rootRef} className={cn("overflow-x-clip", className)}>
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[5] block h-screen w-screen"
        />
        {children}
      </div>
    </ParticleContext.Provider>
  );
}

/** An empty box the particles form a shape inside. Size it with className. */
export function ParticleSlot({ id, className }: { id: string; className?: string }) {
  return <div data-particle-slot={id} aria-hidden="true" className={cn("min-w-0", className)} />;
}
