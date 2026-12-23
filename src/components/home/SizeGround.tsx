import { useEffect, useRef, type ReactNode } from "react";
import { useLang } from "../../i18n";

/** Ground height in px: under the first size, added per size, added under the chosen one
 *  (less than a step, so a bigger size always stands higher) */
const WIDE = [118, 44, 32];
const PHONE = [22, 20, 14];

/**
 * Liquid ground that rises in steps, one per organisation size. Every `.size-stop` inside stands
 * on it and rides along. Each step is a spring tied to its neighbours, so lifting one sends a
 * small wave through the rest; a brand with more sizes makes the ground flow into more steps.
 */
export function SizeGround({ count, chosen, children }: { count: number; chosen: number; children: ReactNode }) {
  const { dir } = useLang();
  const root = useRef<HTMLDivElement>(null);
  const update = useRef<(n: number, i: number) => void>(undefined);
  const latest = useRef([count, chosen]);

  useEffect(() => {
    const el = root.current!;
    const svg = el.querySelector("svg")!;
    const path = svg.querySelector("path")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let [n, pick] = latest.current;
    let now: number[] = [], goal: number[] = [], speed: number[] = [], raf = 0, last = 0, W = 0, H = 0, left = 0, inner = 0;

    const aim = () => {
      const [base, step, lift] = window.innerWidth >= 640 ? WIDE : PHONE;
      goal = Array.from({ length: n }, (_, i) => base + i * step + (i === pick ? lift : 0));
    };
    const measure = () => {
      const list = el.querySelector<HTMLElement>(".size-stops")!;
      W = el.clientWidth;
      H = el.clientHeight;
      left = list.offsetLeft;
      inner = list.offsetWidth;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    };
    const draw = () => {
      const heights = dir === "rtl" ? [...now].reverse() : now; // left to right
      const col = inner / n, soft = Math.min(col * 0.3, 70);
      let d = `M0 ${H}L0 ${(H - heights[0]).toFixed(1)}`;
      for (let i = 1; i < n; i++) {
        const x = left + i * col, a = (H - heights[i - 1]).toFixed(1), b = (H - heights[i]).toFixed(1);
        d += `L${(x - soft).toFixed(1)} ${a}C${x.toFixed(1)} ${a} ${x.toFixed(1)} ${b} ${(x + soft).toFixed(1)} ${b}`;
      }
      path.setAttribute("d", `${d}L${W} ${(H - heights[n - 1]).toFixed(1)}L${W} ${H}Z`);
      el.querySelectorAll<HTMLElement>(".size-stop").forEach((s, i) => s.style.setProperty("--up", `${(-(now[i] ?? 0)).toFixed(1)}px`));
    };
    const jump = () => { raf = 0; now = [...goal]; speed = goal.map(() => 0); draw(); };
    const frame = (time: number) => {
      let rest = Math.min(time - last, 48);
      last = time;
      for (; rest > 0; rest -= 4) {
        const dt = Math.min(rest, 4) / 1000;
        const off = now.map((v, i) => v - goal[i]);
        for (let i = 0; i < n; i++) {
          const pull = (off[i - 1] ?? off[i]) + (off[i + 1] ?? off[i]) - 2 * off[i];
          speed[i] += (-off[i] * 130 + pull * 45 - speed[i] * 12) * dt;
        }
        for (let i = 0; i < n; i++) now[i] += speed[i] * dt;
      }
      if (now.every((v, i) => Math.abs(v - goal[i]) < 0.1 && Math.abs(speed[i]) < 1)) return jump();
      draw();
      raf = requestAnimationFrame(frame);
    };

    update.current = (count2, i) => {
      if (count2 !== n) { // keep the ground's present form, sampled at the new steps
        const old = now;
        now = Array.from({ length: count2 }, (_, k) => old[Math.min(old.length - 1, Math.floor(((k + 0.5) / count2) * old.length))]);
        speed = now.map(() => 0);
        n = count2;
      }
      pick = i;
      latest.current = [count2, i];
      aim();
      if (reduced.matches) return jump();
      draw(); // new photos stand on the ground from their first frame
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    measure();
    aim();
    jump();
    const ro = new ResizeObserver(() => {
      if (el.clientWidth === W && el.clientHeight === H) return;
      cancelAnimationFrame(raf);
      measure();
      aim();
      jump();
    });
    ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [dir]);

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    update.current?.(count, chosen);
  }, [count, chosen]);

  return (
    <div ref={root} className="size-ground">
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 size-full"><path className="fill-storm-10" /></svg>
      {children}
    </div>
  );
}
