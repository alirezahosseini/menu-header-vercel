import { useEffect, useRef } from "react";
import { useLang } from "../../i18n";

const N = 28; // points along the edge
/** The edge's resting shape on each slide, −1…1 along its length (u: 0…1) */
const SHAPES: ((u: number) => number)[] = [
  (u) => Math.sin(4.2 * u + 0.5),
  (u) => Math.cos(6 * u + 0.6) * 0.8,
  (u) => -Math.sin(4.4 * u + 0.2),
  (u) => Math.sin(7.4 * u - 0.9) * 0.75,
];

/**
 * The yellow liquid the hero pictures stand on: beside the copy on wide screens, above it on
 * phones. Its edge is a row of springs tied to their neighbours. A slide change sends a wave along
 * it, the mouse pushes it, and the frames stop once it is calm.
 */
export function HeroLiquid({ index }: { index: number }) {
  const { dir } = useLang();
  const svg = useRef<SVGSVGElement>(null);
  const change = useRef<(i: number) => void>(undefined);
  const latest = useRef(index);

  useEffect(() => {
    const el = svg.current!;
    const stage = el.parentElement!;
    const path = el.querySelector("path")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const x = new Float64Array(N), v = new Float64Array(N), from = new Float64Array(N), to = new Float64Array(N);
    let W = 0, H = 0, wide = true, base = 0, amp = 0, since = 1e4, raf = 0, last = 0;

    const aim = () => { for (let i = 0; i < N; i++) to[i] = SHAPES[latest.current % SHAPES.length](i / (N - 1)) * amp; };
    const settle = () => { x.set(to); from.set(to); v.fill(0); since = 1e4; };

    const draw = () => {
      const len = wide ? H : W;
      const side = wide && dir === "ltr" ? -1 : 1;
      const at = (i: number) => {
        const along = (i / (N - 1)) * len, across = base + side * x[i];
        return wide ? [across, along] : [along, across];
      };
      const p = (a: number[]) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`;
      let d = `M${p(at(0))}`;
      for (let i = 1; i < N - 1; i++) {
        const a = at(i), b = at(i + 1);
        d += `Q${p(a)} ${p(i === N - 2 ? b : [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2])}`;
      }
      path.setAttribute("d", d + (wide ? (side === 1 ? `L0 ${H}L0 0Z` : `L${W} ${H}L${W} 0Z`) : `L${W} 0L0 0Z`));
    };

    const frame = (now: number) => {
      let left = Math.min(now - last, 48);
      last = now;
      for (; left > 0; left -= 4) {
        const dt = Math.min(left, 4) / 1000;
        since += dt * 1000;
        for (let i = 0; i < N; i++) {
          const goal = since > i * 16 ? to[i] : from[i]; // the wave runs from one end to the other
          const pull = (x[Math.max(i - 1, 0)] + x[Math.min(i + 1, N - 1)] - 2 * x[i]) * 900;
          v[i] += ((goal - x[i]) * 60 + pull - v[i] * 5.5) * dt;
        }
        for (let i = 0; i < N; i++) x[i] += v[i] * dt;
      }
      draw();
      const calm = since > N * 16 && x.every((q, i) => Math.abs(q - to[i]) < 0.15 && Math.abs(v[i]) < 1.5);
      raf = calm ? 0 : requestAnimationFrame(frame);
    };
    const wake = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    const layout = () => {
      const media = stage.querySelector<HTMLElement>(".slide-media")!;
      W = stage.clientWidth;
      H = stage.clientHeight;
      wide = window.matchMedia("(min-width: 64rem)").matches;
      amp = wide ? Math.min(46, W * 0.031) : 13;
      // offset*, not getBoundingClientRect: the pictures may be mid-transition
      base = wide ? (dir === "ltr" ? media.offsetLeft : media.offsetLeft + media.offsetWidth) : media.offsetTop + media.offsetHeight + 6;
      el.setAttribute("viewBox", `0 0 ${W} ${H}`);
      aim();
      settle();
      draw();
    };

    change.current = (i) => {
      if (i === latest.current) return;
      from.set(to);
      latest.current = i;
      aim();
      if (reduced.matches) { settle(); draw(); return; }
      since = 0;
      for (let k = 0; k < N; k++) v[k] += (wide ? 170 : 70) * Math.sin((k / (N - 1)) * Math.PI);
      wake();
    };

    const push = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced.matches || !wide) return;
      const r = stage.getBoundingClientRect();
      const side = dir === "ltr" ? -1 : 1;
      const px = e.clientX - r.left, py = e.clientY - r.top;
      const nearest = Math.round((py / H) * (N - 1));
      if (nearest < 0 || nearest >= N || Math.abs(px - base - side * x[nearest]) > 70) return;
      const force = Math.max(-40, Math.min(40, e.movementX)) * side * 5;
      for (let i = 0; i < N; i++) {
        const gap = ((i / (N - 1)) * H - py) / 60;
        v[i] = Math.max(-420, Math.min(420, v[i] + force * Math.exp(-gap * gap)));
      }
      wake();
    };

    layout();
    if (!reduced.matches) { // once, on arrival: a still, straight edge starts to move
      x.fill(0);
      from.set(x);
      since = 0;
      wake();
    }
    let size = `${W} ${H}`;
    const ro = new ResizeObserver(() => {
      const now = `${stage.clientWidth} ${stage.clientHeight}`;
      if (now !== size) { size = now; layout(); }
    });
    ro.observe(stage);
    stage.addEventListener("pointermove", push);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      stage.removeEventListener("pointermove", push);
    };
  }, [dir]);

  useEffect(() => change.current?.(index), [index]);

  return (
    <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full">
      <path className="fill-okr-50" />
    </svg>
  );
}
