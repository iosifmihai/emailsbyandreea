import { useCallback, useSyncExternalStore } from "react";

/** Reactive media query, used where layout differences need real markup
 *  differences rather than just CSS. While hydrating it answers false, as the
 *  build did, and corrects itself straight after. */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
