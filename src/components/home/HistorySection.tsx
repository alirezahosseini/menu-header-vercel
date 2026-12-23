import { useEffect, useRef } from "react";
import { company, history } from "../../data/home";
import { useLang } from "../../i18n";
import { ROAD, roadPath, sampleRoad, streamPath, type Sample } from "../../lib/road";
import { Icon } from "../Icon";
import { Mixed } from "../Mixed";
import { SectionHead, container, sectionY } from "./Section";

/**
 * The company's history as one winding road. Every year is on screen as plain text; the road is
 * drawn behind it from the measured positions of the stops, so it follows any layout (four, two
 * or one column, RTL or LTR). Scrolling moves a liquid line along it that pools at each stop.
 */
export default function HistorySection() {
  const { t, dir } = useLang();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const items = [...el.querySelectorAll<HTMLElement>(".road-stop")];
    const marks = items.map((x) => x.querySelector<HTMLElement>(".road-mark")!);
    const [bed, line, stream] = el.querySelectorAll<SVGPathElement>("path");
    const pads = [...el.querySelectorAll("circle")];
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let samples: Sample[] = [];
    let raf = 0, last = 0, head = 0, speed = 0;
    const pool = items.map(() => ({ at: 0, r: 0, v: 0, hover: false }));

    const goal = () => {
      const from = pool[0].at;
      const to = pool[pool.length - 1].at;
      if (still.matches) return to;
      const box = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.74 - box.top) / box.height;
      return from + (to - from) * Math.min(1, Math.max(0, p));
    };

    const paint = () => {
      stream.setAttribute("d", streamPath(samples, pool, head));
      pool.forEach((p, i) => items[i].toggleAttribute("data-on", p.r > ROAD.stop * 0.5));
    };
    const target = (p: (typeof pool)[number]) => (head >= p.at - ROAD.drop ? ROAD.stop + (p.hover ? 6 : 0) : 0);

    const step = (now: number) => {
      let dt = Math.min(now - last, 48);
      last = now;
      const to = goal();
      for (; dt > 0; dt -= 4) {
        speed += ((to - head) * 38 - speed * 12.4) * 0.004; // no overshoot: the line never runs past
        head += speed * 0.004;
        for (const p of pool) {
          p.v += ((target(p) - p.r) * 210 - p.v * 15) * 0.004; // a little bounce as a stop fills
          p.r = Math.max(0, p.r + p.v * 0.004);
        }
      }
      const moving = Math.abs(to - head) > 0.3 || Math.abs(speed) > 1 || pool.some((p) => Math.abs(target(p) - p.r) > 0.1 || Math.abs(p.v) > 0.5);
      paint();
      raf = moving ? requestAnimationFrame(step) : 0;
    };
    const wake = () => {
      if (!samples.length) return;
      if (still.matches) {
        head = goal();
        for (const p of pool) p.r = target(p);
        paint();
      } else if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const layout = () => {
      const box = el.getBoundingClientRect();
      const at = marks.map((m) => {
        const b = m.getBoundingClientRect();
        return { x: b.left - box.left + b.width / 2, y: b.top - box.top + b.height / 2 };
      });
      const d = roadPath(at, box.width, ROAD.half + 2);
      bed.setAttribute("d", d);
      line.setAttribute("d", d);
      pads.forEach((c, i) => { c.setAttribute("cx", String(at[i].x)); c.setAttribute("cy", String(at[i].y)); });
      const before = pool[pool.length - 1].at;
      samples = sampleRoad(bed);
      let from = 0;
      at.forEach((p, i) => {
        let best = Infinity;
        for (let k = from; k < samples.length; k++) {
          const dist = Math.hypot(samples[k].x - p.x, samples[k].y - p.y);
          if (dist < best) { best = dist; from = k; }
          else if (best < ROAD.step && dist > 60) break;
        }
        pool[i].at = from * ROAD.step;
      });
      head = before ? (head / before) * pool[pool.length - 1].at : pool[0].at;
      paint();
      wake();
    };

    const hover = items.map((x, i) => {
      const on = (e: PointerEvent) => { pool[i].hover = e.type === "pointerenter" && e.pointerType === "mouse"; wake(); };
      x.addEventListener("pointerenter", on);
      x.addEventListener("pointerleave", on);
      return on;
    });
    const ro = new ResizeObserver(layout);
    ro.observe(el);
    items.forEach((x) => ro.observe(x)); // rows can trade height (web font arriving) while the total stays the same
    layout(); // draw at once; the observer only follows later changes
    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", wake);
      items.forEach((x, i) => { x.removeEventListener("pointerenter", hover[i]); x.removeEventListener("pointerleave", hover[i]); });
    };
  }, [dir]);

  return (
    <section aria-labelledby="history-title" className={`bg-storm-90 ${sectionY}`}>
      <div className={container}>
        <SectionHead id="history-title" title={history.title} text={history.text} />
        <div ref={root} className="road mt-14 sm:mt-20">
          <svg aria-hidden="true" className="road-map">
            <path className="road-bed" />
            <path className="road-line" />
            {company.timeline.map((m) => <circle key={m.year.en} r={ROAD.stop} className="road-pad" />)}
            <path className="road-stream" />
          </svg>
          <ol className="road-stops">
            {company.timeline.map((m, i) => (
              <li key={m.year.en} className="road-stop">
                <span aria-hidden="true" className="road-mark"><Icon name={history.icons[i]} /></span>
                <div className="road-text">
                  <p className="road-year">{t(m.year)}</p>
                  <h3 className="mt-1 text-lg font-extrabold leading-8 text-storm-10">{t(m.title)}</h3>
                  <p className="mt-1 max-w-[17rem] text-[0.95rem] leading-7 text-storm-30"><Mixed>{t(m.text)}</Mixed></p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
