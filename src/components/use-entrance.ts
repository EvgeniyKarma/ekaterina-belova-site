import { useEffect, useState, type RefObject } from "react";

/** Reveal once, only after the actual element enters the viewport. */
export function useEntrance(
  target: RefObject<HTMLElement | null>,
  prepare: () => Promise<unknown>,
) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        prepare()
          .catch(() => {})
          .finally(() => {
            if (active) setReady(true);
          });
      },
      { threshold: 0.15 },
    );
    if (target.current) observer.observe(target.current);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [target, prepare]);
  return ready;
}
