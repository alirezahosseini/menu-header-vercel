import { useEffect, useRef, type ReactNode } from "react";
import { useLang } from "../../i18n";
import { Icon } from "../Icon";

const SIZE = 600;
const C = SIZE / 2;
const R = 250; // centre line of the band
const THIN = 9; // half thickness of the band…
const DROP = 46; // …and radius of the drop that holds the chosen icon
const POINTS = 360;
const TAU = Math.PI * 2;
/** Where each item's icon sits, for left-to-right: the first two on the left, the last two on the right */
const ANGLES = [-143, 143, -37, 37].map((d) => (d * Math.PI) / 180);
const near = (a: number) => a - TAU * Math.round(a / TAU); // −π…π

/**
 * The life cycle as one closed band of liquid. A swelling travels along it to the chosen icon,
 * its tail a little behind its head, so it stretches on the way. On touch screens scrolling
 * takes it once round. Decorative; the items beside it are the content.
 */
export function CycleRing({ icons, active, onPick, children }: { icons: string[]; active: number; onPick: (i: number) => void; children: ReactNode }) {
  const { dir } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const aim = useRef<(i: number) => void>(undefined);
  const chosen = useRef(active);
  const spots = dir === "rtl" ? ANGLES.map((a) => Math.PI - a) : ANGLES;

  useEffect(() => {
    const el = root.current!;
    const path = el.querySelector("path")!;
    const nodes = [...el.querySelectorAll<HTMLElement>(".cycle-node")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(hover: none)");
    const at = dir === "rtl" ? ANGLES.map((a) => Math.PI - a) : ANGLES;
    let goal = at[chosen.current], head = goal, tail = goal, speed = 0, raf = 0, last = 0;

    const draw = () => {
      const mid = (head + tail) / 2, half = Math.abs(head - tail) / 2;
      const size = DROP / (1 + half * 0.6); // the same liquid, stretched thinner
      const outer: string[] = [], inner: string[] = [];
      for (let i = 0; i < POINTS; i++) {
        const a = (i / POINTS) * TAU;
        const off = Math.max(0, Math.abs(near(a - mid)) - half) * R; // px along the band to the drop
        const drop = Math.sqrt(Math.max(0, size * size - off * off));
        const neck = THIN + size * 0.42 * Math.exp(-((off / (size * 1.5)) ** 2));
        const soft = Math.max(26 - Math.abs(drop - neck), 0) / 26; // smooth maximum: no crease where they meet
        const w = Math.max(drop, neck) + soft * soft * 6.5;
        const x = Math.cos(a), y = Math.sin(a);
        outer.push(`${(C + (R + w) * x).toFixed(1)} ${(C + (R + w) * y).toFixed(1)}`);
        inner.push(`${(C + (R - w) * x).toFixed(1)} ${(C + (R - w) * y).toFixed(1)}`);
      }
      path.setAttribute("d", `M${outer.join("L")}ZM${inner.reverse().join("L")}Z`);
      nodes.forEach((n, i) => n.toggleAttribute("data-on", Math.abs(near(at[i] - head)) < 0.16));
    };

    const frame = (now: number) => {
      let left = Math.min(now - last, 48);
      last = now;
      for (; left > 0; left -= 4) {
        const dt = Math.min(left, 4) / 1000;
        speed += ((goal - head) * 95 - speed * 14) * dt;
        head += speed * dt;
        tail += (head - tail) * 9 * dt;
      }
      const calm = Math.abs(goal - head) < 0.001 && Math.abs(speed) < 0.005 && Math.abs(head - tail) < 0.002;
      if (calm) head = tail = goal;
      draw();
      raf = calm ? 0 : requestAnimationFrame(frame);
    };
    const go = (a: number) => {
      goal = a;
      if (reduced.matches) { head = tail = goal; speed = 0; draw(); return; }
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    aim.current = (i) => {
      chosen.current = i;
      if (!touch.matches || reduced.matches) go(goal + near(at[i] - goal)); // the short way round
    };

    const onScroll = () => {
      if (!touch.matches || reduced.matches) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = Math.max(0, Math.min(1, 0.95 - (r.top + r.height / 2) / innerHeight));
      go(at[0] + p * TAU * (dir === "rtl" ? 1 : -1));
    };

    draw();
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
    };
  }, [dir]);

  useEffect(() => aim.current?.(active), [active]);

  return (
    <div ref={root} className="cycle-ring">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true"><path fillRule="evenodd" className="fill-okr-50" /></svg>
      {icons.map((icon, i) => (
        <span
          key={icon}
          aria-hidden="true"
          onPointerEnter={() => onPick(i)}
          className="cycle-node"
          style={{ left: `${((C + R * Math.cos(spots[i])) / SIZE) * 100}%`, top: `${((C + R * Math.sin(spots[i])) / SIZE) * 100}%` }}
        >
          <Icon name={icon} />
        </span>
      ))}
      <div className="cycle-copy">{children}</div>
    </div>
  );
}
