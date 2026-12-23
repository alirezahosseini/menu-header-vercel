import { useEffect, useId, useRef, type ReactNode } from "react";
import { badgePath, liquidPath, scoopPath, type Geometry, type ScoopCorner } from "../lib/liquid";

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const ease = (x: number) => x * x * (3 - 2 * x);

/**
 * Card whose corner is cut around a round badge. When it becomes active the badge flows into the
 * card: the two shapes join like drops, ink spreads from the badge and its arrow turns outwards.
 *
 * Active = mouse over, keyboard focus, or, on touch screens, the card in the middle of the screen.
 * One spring value (0 apart, 1 joined) drives everything, so it can turn back at any moment.
 * Geometry comes from CSS custom properties (--scoop-*); the frames never re-render React.
 */
export function LiquidCard({ corner, icon, className = "", children }: { corner: ScoopCorner; icon: ReactNode; className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const el = root.current!;
    const path = el.querySelector("path")!;
    const badge = el.querySelector<HTMLElement>(".scoop-badge")!;
    const gradient = el.querySelector("radialGradient")!;
    const stops = [...gradient.querySelectorAll("stop")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const side = corner.endsWith("left") ? 1 : -1;
    const down = corner.startsWith("bottom") ? -1 : 1;
    let g: Geometry = { badge: 56, gap: 8, fillet: 24, radius: 24 };
    let w = 0, h = 0, raf = 0, last = 0;
    let m = 0, speed = 0, goal = 0;

    const draw = () => {
      if (!w || !h) return;
      const t = clamp(m);
      const blend = 26 * Math.max(0, m) + 44 * t ** 3; // the cubic part closes the last dents
      const pull = Math.sin(Math.PI * t) * g.gap * 0.9;
      const rest = m < 0.002;
      path.setAttribute("d", rest ? scoopPath(w, h, corner, g) + badgePath(w, h, corner, g) : liquidPath(w, h, corner, g, blend, pull));

      // Ink: yellow fills the badge from its centre, then bleeds into the card
      const c = g.badge / 2;
      const rim = c + g.gap / 2; // inside the gap, so the colour change is never seen
      const ink = ease(clamp(t / 0.4)) * rim;
      const bleed = rim + ease(clamp((t - 0.3) / 0.7)) * c * 4.9;
      const full = c * 6;
      const filling = ink < rim;
      const at = filling ? [ink, ink, rim, rim, Math.max(rim, bleed)] : [c, c, c, c + (bleed - c) * 0.4, bleed];
      stops.forEach((stop, i) => {
        stop.setAttribute("offset", String(at[i] / full));
        if (i && i < 4) stop.setAttribute("class", i === 3 ? (filling ? "ink-card" : "ink-soft") : filling ? "ink-badge" : "ink-on");
      });

      const s = pull * Math.SQRT1_2;
      badge.style.transform = `translate(${s * side}px, ${s * down}px)`;
      (badge.firstElementChild as HTMLElement).style.rotate = `${45 * m * side}deg`;
      el.toggleAttribute("data-lit", t > 0.22);
    };

    const step = (now: number) => {
      // fixed 4 ms sub-steps: same feel on 60 and 144 Hz screens
      let dt = Math.min(now - last, 48);
      last = now;
      for (; dt > 0; dt -= 4) {
        speed += ((goal - m) * 150 - speed * 19) * 0.004;
        m += speed * 0.004;
      }
      if (Math.abs(goal - m) < 0.001 && Math.abs(speed) < 0.01) { m = goal; speed = 0; raf = 0; }
      else raf = requestAnimationFrame(step);
      draw();
    };
    const go = (to: number) => {
      if (goal === to) return;
      goal = to;
      if (still.matches) { m = to; draw(); return; }
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };

    const why = { hover: false, focus: false, centre: false };
    const set = (key: keyof typeof why, on: boolean) => { why[key] = on; go(why.hover || why.focus || why.centre ? 1 : 0); };
    const enter = (e: PointerEvent) => e.pointerType === "mouse" && set("hover", true);
    const leave = () => set("hover", false);
    const focus = (e: FocusEvent) => set("focus", (e.target as Element).matches(":focus-visible"));
    const blur = () => set("focus", false);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focus);
    el.addEventListener("focusout", blur);

    let io: IntersectionObserver | undefined;
    if (window.matchMedia("(hover: none)").matches) {
      io = new IntersectionObserver(([x]) => set("centre", x.isIntersecting), { rootMargin: "-25% -49% -25% -49%" });
      io.observe(el);
    }
    const ro = new ResizeObserver(() => {
      const cs = getComputedStyle(el);
      const v = (name: string) => parseFloat(cs.getPropertyValue(name)) || 0;
      g = { badge: v("--scoop-badge"), gap: v("--scoop-gap"), fillet: v("--scoop-fillet"), radius: v("--scoop-radius") };
      w = el.offsetWidth;
      h = el.offsetHeight;
      const c = g.badge / 2;
      gradient.setAttribute("cx", String(corner.endsWith("right") ? w - c : c));
      gradient.setAttribute("cy", String(corner.startsWith("bottom") ? h - c : c));
      gradient.setAttribute("r", String(c * 6));
      draw();
    });
    ro.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io?.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focus);
      el.removeEventListener("focusout", blur);
    };
  }, [corner]);

  return (
    <div ref={root} data-corner={corner} className={`scoop ${className}`}>
      <svg aria-hidden="true" className="scoop-surface">
        <defs>
          <radialGradient id={id} gradientUnits="userSpaceOnUse">
            <stop className="ink-on" />
            <stop className="ink-badge" />
            <stop className="ink-badge" />
            <stop className="ink-card" />
            <stop className="ink-card" />
          </radialGradient>
        </defs>
        <path fill={`url(#${id})`} />
      </svg>
      {children}
      <span aria-hidden="true" className="scoop-badge">
        <span>{icon}</span>
      </span>
    </div>
  );
}
