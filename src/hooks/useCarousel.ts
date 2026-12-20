import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

/**
 * Accessible carousel state (WAI-ARIA APG "Carousel" pattern), shared by both sliders.
 *
 * - Autoplay timing is driven by a CSS animation on the active progress bar; its
 *   `animationend` calls `next()`. Pausing = `animation-play-state: paused`, so the visible
 *   progress and the real timer can never drift apart.
 * - Pauses on hover, on keyboard focus inside, when the tab is hidden, and via an explicit
 *   pause button (WCAG 2.2.2). The explicit pause is sticky.
 * - No autoplay at all with `prefers-reduced-motion: reduce`.
 * - Direction-aware: in RTL ArrowLeft / swipe-right go to the NEXT slide, mirrored in LTR.
 * - `durations[i]` overrides the interval per slide (e.g. a slide with its own animation), and
 *   `restart()` starts the current slide's timer again.
 */
export function useCarousel(
  count: number,
  { interval = 6500, dir = "rtl" as "rtl" | "ltr", durations = [] as (number | undefined)[] } = {},
) {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [reduced, setReduced] = useState(false);
  const start = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const vis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", vis);
    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", vis);
    };
  }, []);

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count]);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + count) % count), [count]);

  const autoplay = !reduced && !userPaused;
  const paused = hover || focusWithin || hidden;
  const playing = autoplay && !paused;

  const rootProps = {
    "data-autoplay": autoplay ? "on" : "off",
    "data-paused": paused ? "" : undefined,
    style: { "--carousel-interval": `${durations[index] ?? interval}ms` } as CSSProperties,
    onPointerEnter: (e: PointerEvent) => {
      if (e.pointerType === "mouse") setHover(true);
    },
    onPointerLeave: (e: PointerEvent) => {
      if (e.pointerType === "mouse") setHover(false);
    },
    onFocus: (e: FocusEvent) => {
      // only keyboard focus pauses (a mouse click on a dot shouldn't freeze the carousel)
      if ((e.target as HTMLElement).matches(":focus-visible")) setFocusWithin(true);
    },
    onBlur: (e: FocusEvent) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocusWithin(false);
    },
    onKeyDown: (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest("input, textarea")) return;
      const fwd = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
      const back = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
      if (e.key === fwd) {
        e.preventDefault();
        next();
      } else if (e.key === back) {
        e.preventDefault();
        prev();
      }
    },
  };

  /* Swipe on the slide viewport (touch + pen; mouse drag is not hijacked) */
  const swipeProps = {
    onPointerDown: (e: PointerEvent) => {
      if (e.pointerType !== "mouse") start.current = { x: e.clientX, y: e.clientY };
    },
    onPointerUp: (e: PointerEvent) => {
      const s = start.current;
      start.current = null;
      if (!s) return;
      const dx = e.clientX - s.x;
      const dy = e.clientY - s.y;
      if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      // RTL: a swipe towards the right reveals the next slide; LTR is mirrored
      if ((dx > 0) === (dir === "rtl")) next();
      else prev();
    },
    onPointerCancel: () => {
      start.current = null;
    },
    style: { touchAction: "pan-y" } as CSSProperties,
  };

  return {
    index,
    go,
    next,
    prev,
    autoplay,
    playing,
    userPaused,
    togglePlay: () => setUserPaused((p) => !p),
    /** restart the current slide's timer (use `run` as the progress element's key) */
    restart: () => setRun((r) => r + 1),
    run,
    rootProps,
    swipeProps,
    /** spread on the active progress-fill element */
    onProgressEnd: next,
  };
}