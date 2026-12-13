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
import { createSlotScene, type SlotConfig } from "@/lib/particles/engine";
import { cn } from "@/lib/cn";

type ParticleContextValue = {
  slots: Record<string, SlotConfig>;
  indices: Record<string, number>;
  setIndex: (id: string, index: number) => void;
  getIndex: (id: string) => number;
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
 * Provides the slot shapes for a page. Each `<ParticleSlot>` inside it draws its
 * own shape in its own section. `slots` is created by the caller (see
 * components/home/home-particles.tsx), so this component knows nothing about
 * specific shapes or sections.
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
  const [config] = useState(slots);
  const [indices, setIndices] = useState<Record<string, number>>({});
  const indicesRef = useRef(indices);

  useEffect(() => {
    indicesRef.current = indices;
  }, [indices]);

  const setIndex = useCallback((id: string, index: number) => {
    setIndices((prev) => (prev[id] === index ? prev : { ...prev, [id]: index }));
  }, []);

  const getIndex = useCallback((id: string) => indicesRef.current[id] ?? 0, []);

  const value = useMemo(() => ({ slots: config, indices, setIndex, getIndex }), [config, indices, setIndex, getIndex]);

  return (
    <ParticleContext.Provider value={value}>
      {/* Clips the canvases' scatter margin so it never causes sideways scrolling. */}
      <div className={cn("overflow-x-clip", className)}>{children}</div>
    </ParticleContext.Provider>
  );
}

/**
 * An empty box the dots form a shape inside. Size it with className.
 * Its canvas overhangs the box slightly so dots can scatter while morphing.
 */
export function ParticleSlot({ id, className }: { id: string; className?: string }) {
  // Outside a <ParticleField> (e.g. a shared section reused on another page)
  // the slot simply stays an empty box.
  const ctx = useContext(ParticleContext);
  const hostRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const config = ctx?.slots[id];
  const setIndex = ctx?.setIndex;
  const getIndex = ctx?.getIndex;

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas || !config || !setIndex || !getIndex) return;
    return createSlotScene({
      canvas,
      host,
      config,
      getIndex: () => getIndex(id),
      onMorph: (i) => setIndex(id, i),
    });
  }, [id, config, getIndex, setIndex]);

  return (
    <div ref={hostRef} data-particle-slot={id} aria-hidden="true" className={cn("relative min-w-0", className)}>
      {/* -left-12/-top-12 = 48px, matching BLEED in lib/particles/engine.ts. */}
      <canvas ref={canvasRef} className="pointer-events-none absolute -left-12 -top-12 block" />
    </div>
  );
}
