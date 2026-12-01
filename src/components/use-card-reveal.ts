import { useEffect, useRef } from "react";
import "./card-reveal.css";

/** Desktop-only stagger, grouped by cards actually entering the viewport. */
export function useCardReveal() {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cards = Array.from(
      container.current?.querySelectorAll<HTMLElement>("[data-stagger-card]") ??
        [],
    );
    const enabled = window.matchMedia(
      "(min-width: 1200px) and (prefers-reduced-motion: no-preference)",
    );
    const seen = new Set<HTMLElement>();
    let observer: IntersectionObserver | undefined;
    const show = (card: HTMLElement, delay = 0) => {
      seen.add(card);
      card.style.setProperty("--card-delay", `${delay}ms`);
      card.dataset.cardEnter = "visible";
      observer?.unobserve(card);
    };
    const sync = () => {
      observer?.disconnect();
      cards.forEach((card) => {
        delete card.dataset.cardEnter;
        card.style.removeProperty("--card-delay");
      });
      if (!enabled.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          const entering = new Set(
            entries
              .filter(
                (entry) =>
                  entry.isIntersecting && entry.intersectionRatio >= 0.2,
              )
              .map((entry) => entry.target),
          );
          cards
            .filter((card) => entering.has(card) && !seen.has(card))
            .forEach((card, index) => show(card, index * 70));
        },
        {
          threshold: 0.2,
          rootMargin: `0px 0px -${Math.round(window.innerHeight * 0.15)}px 0px`,
        },
      );
      cards.forEach((card) => {
        if (seen.has(card)) return;
        card.dataset.cardEnter = "pending";
        observer?.observe(card);
      });
    };
    // Keyboard navigation never waits for a decorative entrance.
    const onFocus = (event: FocusEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(
        "[data-stagger-card]",
      );
      if (card && cards.includes(card)) {
        show(card);
        delete card.dataset.cardEnter;
      }
    };
    const element = container.current;
    element?.addEventListener("focusin", onFocus);
    enabled.addEventListener("change", sync);
    window.addEventListener("resize", sync);
    sync();
    return () => {
      observer?.disconnect();
      enabled.removeEventListener("change", sync);
      window.removeEventListener("resize", sync);
      element?.removeEventListener("focusin", onFocus);
      cards.forEach((card) => {
        delete card.dataset.cardEnter;
        card.style.removeProperty("--card-delay");
      });
    };
  }, []);
  return container;
}
