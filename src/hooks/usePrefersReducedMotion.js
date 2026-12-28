import { useMediaQuery } from "./useMediaQuery";

/** Tracks the user's reduced-motion preference, and reacts if it changes. */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
