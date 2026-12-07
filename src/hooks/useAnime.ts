import { useEffect, useRef } from "react";
import { animate, stagger } from "animejs";

export { animate, stagger };

/**
 * Animate child elements when they enter the viewport.
 * Uses anime.js v4 for Awwwards-style staggered reveals.
 */
export function useStaggerReveal(selector = "[data-reveal]") {
  const ref = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    if (!ref.current || hasRun.current) return;
    const el = ref.current;
    const targets = el.querySelectorAll(selector);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRun.current) {
            hasRun.current = true;
            animate(targets, {
              opacity: { to: 1 },
              translateY: { to: 0 },
              duration: 900,
              delay: stagger(70, { start: 120 }),
              ease: "outQuint",
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [selector]);

  return ref;
}

/**
 * Animate menu panel items with stagger when panel opens.
 * Uses anime.js v4 API: animate(targets, { prop: { to: val } })
 */
export function animateMenuItems(container: HTMLElement | null) {
  if (!container) return;
  const items = container.querySelectorAll("[data-menu-item]");
  if (!items.length) return;

  animate(items, {
    opacity: { to: 1 },
    translateY: { to: 0 },
    duration: 480,
    delay: stagger(28, { start: 60 }),
    ease: "outQuint",
  });
}

/**
 * Animate tab content transition using anime.js v4
 */
export function animateTabSwitch(container: HTMLElement | null) {
  if (!container) return;
  const items = container.querySelectorAll("[data-menu-item]");
  if (!items.length) return;

  // Reset items to invisible first
  items.forEach((el) => {
    (el as HTMLElement).style.opacity = "0";
    (el as HTMLElement).style.transform = "translateY(12px)";
  });

  animate(items, {
    opacity: { to: 1 },
    translateY: { to: 0 },
    duration: 420,
    delay: stagger(22, { start: 40 }),
    ease: "outQuint",
  });
}

/**
 * Animate search results appearing
 */
export function animateSearchResults(container: HTMLElement | null) {
  if (!container) return;
  const items = container.querySelectorAll("[data-menu-item]");
  if (!items.length) return;

  items.forEach((el) => {
    (el as HTMLElement).style.opacity = "0";
    (el as HTMLElement).style.transform = "translateY(8px)";
  });

  animate(items, {
    opacity: { to: 1 },
    translateY: { to: 0 },
    duration: 350,
    delay: stagger(25),
    ease: "outQuint",
  });
}
