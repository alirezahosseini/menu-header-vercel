import { useEffect, useRef } from "react";
import { site } from "../data/menu";
import { useLang } from "../i18n";

const COLUMNS = 56; // points along the water surface
const REST = 0.5; // how full the digits are when nothing happens
const FULL = 1.25; // above the digits, so the surface leaves no edge

/**
 * The phone number as a glass filled with brand yellow. The number is real white text; a yellow
 * copy on top is clipped to a water surface. Scrolling to it pours the liquid in, the mouse makes
 * ripples, and hover or keyboard focus fills it to the top. The surface is a row of connected
 * springs, so it always calms down, and then no frames run at all.
 */
export function LiquidCall() {
  const { t, lang } = useLang();
  const root = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const el = root.current!;
    const fill = el.querySelector<HTMLElement>(".call-fill")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const y = new Float64Array(COLUMNS); // height above the level, px
    const v = new Float64Array(COLUMNS);
    let w = 0, h = 0, level = 0, speed = 0, raf = 0, last = 0, px = -1;
    let hover = false, focus = false;

    const goal = () => {
      if (hover || focus) return FULL;
      if (still.matches) return REST;
      const seen = (window.innerHeight - el.getBoundingClientRect().top) / (h * 1.6);
      return REST * Math.min(1, Math.max(0, seen));
    };
    const draw = () => {
      const x = (i: number) => (i / (COLUMNS - 1)) * w;
      const top = (i: number) => h * (1 - level) - y[i];
      let d = `M0 ${h}L0 ${top(0).toFixed(1)}`;
      for (let i = 0; i < COLUMNS - 1; i++) {
        d += `Q${x(i).toFixed(1)} ${top(i).toFixed(1)} ${((x(i) + x(i + 1)) / 2).toFixed(1)} ${((top(i) + top(i + 1)) / 2).toFixed(1)}`;
      }
      fill.style.clipPath = `path("${d}L${w} ${top(COLUMNS - 1).toFixed(1)}L${w} ${h}Z")`;
    };
    const step = (now: number) => {
      let dt = Math.min(now - last, 48);
      last = now;
      const to = goal();
      for (; dt > 0; dt -= 4) {
        speed += ((to - level) * 42 - speed * 11) * 0.004;
        level += speed * 0.004;
        for (let i = 0; i < COLUMNS; i++) {
          const a = y[Math.max(0, i - 1)] + y[Math.min(COLUMNS - 1, i + 1)] - 2 * y[i];
          v[i] += (a * 1500 - y[i] * 26 - v[i] * 2.4) * 0.004;
        }
        for (let i = 0; i < COLUMNS; i++) y[i] += v[i] * 0.004;
      }
      draw();
      const calm = Math.abs(to - level) < 0.001 && Math.abs(speed) < 0.002 && y.every((a, i) => Math.abs(a) < 0.15 && Math.abs(v[i]) < 1.5);
      raf = calm ? 0 : requestAnimationFrame(step);
    };
    const wake = () => {
      if (!w) return;
      if (still.matches) { level = goal(); draw(); return; }
      if (!raf && (Math.abs(goal() - level) > 0.001 || v.some((a) => Math.abs(a) > 1.5))) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };
    /** Push the surface around `at` (0–1 across the number) */
    const splash = (at: number, power: number) => {
      if (still.matches) return;
      for (let i = 0; i < COLUMNS; i++) v[i] += power * Math.exp(-(((i / (COLUMNS - 1) - at) * 11) ** 2));
      wake();
    };

    const where = (e: PointerEvent) => (e.clientX - el.getBoundingClientRect().left) / w;
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hover = true;
      px = where(e);
      splash(px, h * 1.6);
      wake();
    };
    const move = (e: PointerEvent) => {
      if (!hover) return;
      const x = where(e);
      splash(x, Math.min(h * 0.5, Math.abs(x - px) * h * 9));
      px = x;
    };
    const leave = () => { hover = false; wake(); };
    const down = (e: PointerEvent) => splash(where(e), -h * 2.4);
    const onFocus = () => { focus = el.matches(":focus-visible"); wake(); };
    const blur = () => { focus = false; wake(); };

    const ro = new ResizeObserver(() => { w = el.offsetWidth; h = el.offsetHeight; draw(); wake(); });
    ro.observe(el);
    // The first time the number appears, the liquid arrives with a wave from the reading side
    const io = new IntersectionObserver(([x]) => {
      if (!x.isIntersecting) return;
      io.disconnect();
      splash(document.documentElement.dir === "rtl" ? 1 : 0, h * 3);
    }, { threshold: 0.6 });
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointerdown", down);
    el.addEventListener("focus", onFocus);
    el.addEventListener("blur", blur);
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("focus", onFocus);
      el.removeEventListener("blur", blur);
      window.removeEventListener("scroll", wake);
    };
  }, [lang]);

  return (
    <a ref={root} href={`tel:${site.phone.tel}`} data-lang={lang} dir="ltr" className="call">
      <span>{t(site.phone.label)}</span>
      <span aria-hidden="true" className="call-fill">{t(site.phone.label)}</span>
    </a>
  );
}
