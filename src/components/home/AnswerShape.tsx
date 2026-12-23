import { useEffect, useRef } from "react";
import { useLang } from "../../i18n";

const RADIUS = 36;
const FILLET = 30;

/**
 * The chosen problem and its answer as one shape: the panel, and an arm of the same liquid that
 * reaches out under the chosen sentence. The arm's root moves first and its tip follows, so it
 * bends on the way. Draws behind its parent's `.problem-row[aria-pressed=true]` and `.answer`.
 */
export function AnswerShape({ chosen }: { chosen: string }) {
  const { dir } = useLang();
  const svg = useRef<SVGSVGElement>(null);
  const move = useRef<() => void>(undefined);

  useEffect(() => {
    const el = svg.current!;
    const box = el.parentElement!;
    const path = el.querySelector("path")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    // springs: root centre, tip centre, height
    const now = [0, 0, 0], goal = [0, 0, 0], speed = [0, 0, 0];
    const stiff = [190, 105, 150], damp = [21, 13, 20];
    let raf = 0, last = 0, size = "", W = 0, edge = 0, top = 0, bottom = 0;

    const measure = () => {
      const row = box.querySelector<HTMLElement>('.problem-row[aria-pressed="true"]')!;
      const panel = box.querySelector<HTMLElement>(".answer")!;
      W = box.clientWidth;
      edge = panel.offsetWidth;
      top = panel.offsetTop;
      bottom = top + panel.offsetHeight;
      goal[0] = goal[1] = row.offsetTop + row.offsetHeight / 2;
      goal[2] = row.offsetHeight;
      el.setAttribute("viewBox", `0 0 ${W} ${box.clientHeight}`);
    };

    /* Drawn with the panel on the left (Persian); mirrored for English */
    const draw = () => {
      const X = (x: number) => (dir === "rtl" ? x : W - x).toFixed(1);
      const p = (x: number, y: number) => `${X(x)} ${y.toFixed(1)}`;
      const [root, tip, h] = now;
      const half = h / 2, r = Math.min(26, half);
      const pinch = Math.min(half * 0.35, Math.abs(root - tip) * 0.12); // a stretched arm gets thinner
      const up = root - half + pinch, down = root + half - pinch;
      const f1 = Math.max(0, Math.min(FILLET, up - top - RADIUS));
      const f2 = Math.max(0, Math.min(FILLET, bottom - RADIUS - down));
      const t1 = tip - half, t2 = tip + half;
      const a = edge + FILLET, mid = (a + W - r) / 2;
      path.setAttribute("d", [
        `M${p(RADIUS, top)}L${p(edge - RADIUS, top)}Q${p(edge, top)} ${p(edge, top + RADIUS)}`,
        `L${p(edge, up - f1)}Q${p(edge, up)} ${p(a, up)}`,
        `C${p(mid, up)} ${p(mid, t1)} ${p(W - r, t1)}Q${p(W, t1)} ${p(W, t1 + r)}L${p(W, t2 - r)}Q${p(W, t2)} ${p(W - r, t2)}`,
        `C${p(mid, t2)} ${p(mid, down)} ${p(a, down)}Q${p(edge, down)} ${p(edge, down + f2)}`,
        `L${p(edge, bottom - RADIUS)}Q${p(edge, bottom)} ${p(edge - RADIUS, bottom)}L${p(RADIUS, bottom)}`,
        `Q${p(0, bottom)} ${p(0, bottom - RADIUS)}L${p(0, top + RADIUS)}Q${p(0, top)} ${p(RADIUS, top)}Z`,
      ].join(""));
    };

    const frame = (time: number) => {
      let left = Math.min(time - last, 48);
      last = time;
      for (; left > 0; left -= 4) {
        const dt = Math.min(left, 4) / 1000;
        for (let i = 0; i < 3; i++) {
          speed[i] += ((goal[i] - now[i]) * stiff[i] - speed[i] * damp[i]) * dt;
          now[i] += speed[i] * dt;
        }
      }
      const calm = now.every((v, i) => Math.abs(goal[i] - v) < 0.1 && Math.abs(speed[i]) < 1);
      if (calm) jump();
      else { draw(); raf = requestAnimationFrame(frame); }
    };
    const jump = () => {
      raf = 0;
      for (let i = 0; i < 3; i++) { now[i] = goal[i]; speed[i] = 0; }
      draw();
    };
    const key = () => `${box.clientWidth} ${box.clientHeight}`;

    move.current = () => {
      measure();
      size = key();
      if (reduced.matches) return jump();
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    measure();
    jump();
    size = key();
    const ro = new ResizeObserver(() => { // a new layout: in place at once
      if (key() === size) return;
      size = key();
      cancelAnimationFrame(raf);
      measure();
      jump();
    });
    ro.observe(box);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [dir]);

  useEffect(() => move.current?.(), [chosen]);

  return <svg ref={svg} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 size-full"><path className="fill-okr-50" /></svg>;
}
