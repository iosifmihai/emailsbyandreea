import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./usePrefersReducedMotion";

const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Counts from 0 to `target` once the element is scrolled into view.
 *
 * The resting state is the final value, so the prerendered HTML and the first
 * client render both carry the real number. It drops to 0 only as the element's
 * edge enters the viewport, and counts once enough of it is showing. An element
 * already in view on load, or under reduced motion, keeps the final value.
 */
export function useCountUp(target, { duration = 1600 } = {}) {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (reduced || !el || typeof IntersectionObserver === "undefined") return undefined;

    let raf = 0;
    let start = 0;
    let first = true;

    const run = (now) => {
      if (!start) start = now;
      const t = Math.min(1, (now - start) / duration);
      setProgress(easeOut(t));
      if (t < 1) raf = requestAnimationFrame(run);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        const onLoad = first;
        first = false;

        if (!entry.isIntersecting) {
          setProgress(1);
          return;
        }
        // Already on screen when the page loaded: leave the number alone.
        if (onLoad) {
          io.disconnect();
          return;
        }
        setProgress(0);
        // Just under the 0.4 threshold, so rounding cannot miss the crossing.
        if (entry.intersectionRatio > 0.39) {
          io.disconnect();
          raf = requestAnimationFrame(run);
        }
      },
      { threshold: [0, 0.4] },
    );

    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      setProgress(1);
    };
  }, [duration, reduced]);

  return [ref, reduced ? target : Math.round(progress * target)];
}
