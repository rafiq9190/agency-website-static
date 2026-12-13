import { twMerge } from "tailwind-merge";

/**
 * Joins class names, skipping falsy values, and resolves conflicting Tailwind utilities
 * (later classes win, e.g. `cn("inline-flex", "hidden sm:inline-flex")` -> `"hidden sm:inline-flex"`).
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter((className): className is string => Boolean(className)).join(" "));
}
