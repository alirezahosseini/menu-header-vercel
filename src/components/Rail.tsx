import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { useLang, type T } from "../i18n";
import { DirIcon } from "./Icon";

type RailState = { ref: RefObject<HTMLDivElement | null>; atStart: boolean; atEnd: boolean; progress: number; visible: number; go: (step: 1 | -1) => void };

/**
 * State for one horizontally scrolling row. It is a native scroll container, so touch, trackpad,
 * wheel and arrow keys work without script; this only adds the buttons and the position bar.
 * In RTL scrollLeft runs from 0 to negative, hence Math.abs and the direction sign.
 */
export function useRail(): RailState {
  const { dir } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const [s, setS] = useState({ atStart: true, atEnd: false, progress: 0, visible: 1 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const max = el.scrollWidth - el.clientWidth;
      const x = Math.abs(el.scrollLeft);
      setS({ atStart: x < 4, atEnd: x > max - 4, progress: max > 0 ? Math.min(1, x / max) : 0, visible: el.clientWidth / el.scrollWidth });
    };
    const queue = () => { raf ||= requestAnimationFrame(read); };
    read();
    el.addEventListener("scroll", queue, { passive: true });
    const ro = new ResizeObserver(queue);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", queue);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [dir]);

  const go = useCallback(
    (step: 1 | -1) => {
      const el = ref.current;
      if (!el) return;
      const item = el.querySelector("li")?.getBoundingClientRect().width ?? 300;
      const page = Math.max(item, Math.floor((el.clientWidth * 0.8) / item) * item);
      const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollBy({ left: step * page * (dir === "rtl" ? -1 : 1), behavior: smooth ? "smooth" : "auto" });
    },
    [dir],
  );

  return { ref, ...s, go };
}

const label = { prev: { fa: "قبلی", en: "Previous" }, next: { fa: "بعدی", en: "Next" } } satisfies Record<string, T>;

/** Previous / next. aria-disabled (not disabled) at the ends, so keyboard focus is not lost there. */
export function RailButtons({ rail, controls, dark = false }: { rail: RailState; controls: string; dark?: boolean }) {
  const { t } = useLang();
  const btn = (step: 1 | -1, off: boolean) => (
    <button
      type="button"
      aria-controls={controls}
      aria-disabled={off}
      aria-label={t(step === 1 ? label.next : label.prev)}
      onClick={() => !off && rail.go(step)}
      className={`grid size-12 place-items-center rounded-full border transition-colors ${
        dark
          ? "border-white/25 text-white not-aria-disabled:hover:bg-okr-50 not-aria-disabled:hover:text-storm-10"
          : "border-storm-50 text-storm-20 not-aria-disabled:hover:border-storm-20 not-aria-disabled:hover:bg-storm-20 not-aria-disabled:hover:text-white"
      } aria-disabled:cursor-default aria-disabled:opacity-35`}
    >
      <DirIcon to={step === 1 ? "forward" : "back"} />
    </button>
  );
  return (
    <div className="flex gap-2">
      {btn(-1, rail.atStart)}
      {btn(1, rail.atEnd)}
    </div>
  );
}

/** Full-bleed row whose first item lines up with the page container. Items must be <li>. */
export function Rail({ rail, id, labelledBy, children, className = "" }: { rail: RailState; id: string; labelledBy: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rail-box ${className}`}>
      <div ref={rail.ref} id={id} role="region" aria-labelledby={labelledBy} tabIndex={0} className="rail">
        <ul className="rail-track">{children}</ul>
      </div>
    </div>
  );
}

export function RailProgress({ rail, dark = false }: { rail: RailState; dark?: boolean }) {
  return (
    <div aria-hidden="true" className={`h-0.5 flex-1 overflow-hidden rounded-full ${dark ? "bg-white/15" : "bg-storm-90"}`}>
      <div
        className={`h-full rounded-full ${dark ? "bg-okr-50" : "bg-storm-20"}`}
        style={{ width: `${rail.visible * 100}%`, marginInlineStart: `${rail.progress * (1 - rail.visible) * 100}%` }}
      />
    </div>
  );
}
