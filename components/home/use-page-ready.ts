"use client";

import { useEffect, useState } from "react";

/**
 * True once fonts are loaded and the window has fully fired `load` (plus a
 * couple of frames to let layout settle). Gates the hero entrance so words
 * don't start rising mid-paint and race with the particle canvas booting.
 */
export function usePageReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const settle = () => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (!cancelled) setReady(true);
      }));
    };

    const pageLoaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
    const fontsReady = document.fonts?.ready ?? Promise.resolve();

    Promise.all([pageLoaded, fontsReady]).then(settle);
    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
}
