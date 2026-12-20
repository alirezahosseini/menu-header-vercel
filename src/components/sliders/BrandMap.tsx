import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { brands, capitals, hubs, iranEntry, mapCopy as M, origins, seas } from "../../data/brandMap";
import { useLang } from "../../i18n";
import { Icon } from "../Icon";

/**
 * Hero value-proposition map, two scenes played in sequence:
 *  1. world: brands' home countries → curved import arcs to Iran
 *  2. Iran (provinces): Tehran + Shiraz hubs → distribution lines to every provincial capital
 * Geometry is pre-projected by scripts/build-maps.mjs and fetched lazily; points are projected
 * here with the same parameters (Natural Earth 1 / Mercator), so nothing heavier than SVG paths
 * reaches the browser. With prefers-reduced-motion it shows the final state without animation.
 */

type Proj = { k: number; tx: number; ty: number };
type MapData = {
  world: { w: number; h: number; proj: Proj; land: string; iran: string; highlight: Record<string, string> };
  iran: { w: number; h: number; proj: Proj; outline: string; provinces: { id: string; d: string }[] };
};

const R = Math.PI / 180;
const naturalEarth = ([lo, la]: [number, number], { k, tx, ty }: Proj) => {
  const l = lo * R, p = la * R, p2 = p * p, p4 = p2 * p2;
  const x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
  const y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
  return [tx + k * x, ty - k * y] as const;
};
const mercator = ([lo, la]: [number, number], { k, tx, ty }: Proj) =>
  [tx + k * lo * R, ty - k * Math.log(Math.tan(Math.PI / 4 + (la * R) / 2))] as const;

/** Quadratic arc between two points, bowed "up" by a share of its length */
const arc = (a: readonly [number, number], b: readonly [number, number], bend = 0.28) => {
  const [x1, y1] = a, [x2, y2] = b;
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, len = Math.hypot(x2 - x1, y2 - y1);
  return `M${x1.toFixed(1)},${y1.toFixed(1)}Q${mx.toFixed(1)},${(my - len * bend).toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;
};

let cache: Promise<MapData> | null = null;
const loadMap = () => (cache ??= fetch("/maps/brand-map.json").then((r) => r.json()));

/* Sequence timing (ms) */
const ARC_START = 500, ARC_STAGGER = 380, ARC_DRAW = 1500;
const SCENE2_AT = 5400, LINE_STAGGER = 45, LINE_DRAW = 900;
export const BRAND_MAP_DURATION = 16000;

export default function BrandMap({ active, onReplay }: { active: boolean; onReplay?: () => void }) {
  const { t, lang } = useLang();
  const [data, setData] = useState<MapData | null>(null);
  const [scene, setScene] = useState<1 | 2>(1);
  const [drawn, setDrawn] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [tip, setTip] = useState<string | null>(null);
  const timers = useRef<number[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    let alive = true;
    loadMap().then((d) => alive && setData(d));
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => {
      alive = false;
      mq.removeEventListener("change", on);
    };
  }, []);

  const clear = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const play = useCallback(() => {
    clear();
    if (reduced) {
      setScene(2);
      setDrawn(true);
      return;
    }
    setScene(1);
    setDrawn(false);
    // next frame: draw arcs (CSS transitions with per-arc delays) and fly the dots (SMIL)
    timers.current.push(
      window.setTimeout(() => {
        setDrawn(true);
        svgRef.current?.querySelectorAll<SVGAnimateMotionElement>("animateMotion").forEach((m, i) => {
          m.parentElement?.classList.remove("is-flying");
          timers.current.push(
            window.setTimeout(() => {
              m.parentElement?.classList.add("is-flying");
              m.beginElement();
            }, ARC_START + i * ARC_STAGGER),
          );
        });
      }, 60),
      window.setTimeout(() => setScene(2), SCENE2_AT),
    );
  }, [reduced]);

  // play once each time the slide becomes active (and the data is there)
  useEffect(() => {
    if (active && data) play();
    if (!active) clear();
    return clear;
  }, [active, data, play]);

  const show = (s: 1 | 2) => {
    clear();
    setScene(s);
    setDrawn(true);
  };

  const g = useMemo(() => {
    if (!data) return null;
    const W = data.world, I = data.iran;
    const entry = naturalEarth(iranEntry, W.proj);
    const pins = origins
      .map((o) => ({ ...o, xy: naturalEarth(o.at, W.proj), brands: brands.filter((b) => b.origin === o.id) }))
      .filter((o) => o.brands.length);
    const arcs = pins.map((p) => ({ id: p.id, d: arc(p.xy, entry, 0.3) }));
    const hubXY = hubs.map((h) => ({ ...h, xy: mercator(h.at, I.proj) }));
    const lines = capitals
      .map((c) => {
        const xy = mercator(c.at, I.proj);
        const hub = hubXY.reduce((a, b) => (Math.hypot(b.xy[0] - xy[0], b.xy[1] - xy[1]) < Math.hypot(a.xy[0] - xy[0], a.xy[1] - xy[1]) ? b : a));
        const dist = Math.hypot(hub.xy[0] - xy[0], hub.xy[1] - xy[1]);
        return { ...c, xy, hub: hub.id, dist, d: arc(hub.xy, xy, 0.12) };
      })
      .sort((a, b) => a.dist - b.dist);
    return { W, I, entry, pins, arcs, hubXY, lines, seas: seas.map((s) => ({ ...s, xy: mercator(s.at, I.proj) })) };
  }, [data]);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && tip) {
      e.stopPropagation();
      setTip(null);
    }
  };

  /** keep tooltips inside the map: open toward the centre, below the top half / above the bottom half */
  const tipPos = (x: number, y: number, w: number, h: number) => ({
    ...(x < w / 2 ? { left: -12 } : { right: -12 }),
    ...(y < h / 2 ? { top: 18 } : { bottom: 18 }),
  });
  const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;
  const num = (n: number) => n.toLocaleString(lang === "fa" ? "fa-IR" : "en-US");
  const unknown = brands.filter((b) => !b.origin);
  const delay = (ms: number) => ({ transitionDelay: reduced ? "0ms" : `${ms}ms` });

  return (
    <div className="brand-map relative" onKeyDown={onKeyDown} data-scene={scene} data-drawn={drawn || undefined}>
      {/* Text alternative (the map itself is decorative for screen readers) */}
      <div className="sr-only">
        <p>{t(M.srTitle)}</p>
        <ul>
          {brands.map((b) => {
            const o = origins.find((x) => x.id === b.origin);
            return (
              <li key={b.id}>
                {b.name} ({t(b.products)}): {o ? `${t(o.country)}، ${t(M.srImport)}` : t(b.note ?? M.srImport)}
              </li>
            );
          })}
        </ul>
        <p>{t(M.srDistribute)}</p>
      </div>

      {/* Scene switcher + replay */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="inline-flex rounded-full border border-white/10 bg-storm-10/60 p-1 text-[0.78rem] font-bold backdrop-blur">
          {([1, 2] as const).map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={scene === s}
              onClick={() => show(s)}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full px-3 transition-colors ${scene === s ? "bg-okr-50 text-storm-10" : "text-storm-90 hover:text-white"}`}
            >
              <span>{num(s)}</span>
              <span className="sm:hidden">{t(s === 1 ? M.scene1Short : M.scene2Short)}</span>
              <span className="hidden sm:inline">{t(s === 1 ? M.scene1 : M.scene2)}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            play();
            onReplay?.();
          }}
          className="inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-white/15 px-3 text-[0.78rem] font-bold text-storm-90 hover:border-white/40 hover:text-white"
        >
          <Icon name="fa-rotate-right" className="text-[0.7rem]" />
          {t(M.replay)}
        </button>
      </div>

      <div className="relative aspect-[7/5] w-full overflow-hidden rounded-3xl border border-white/[0.07] bg-storm-10/50">
        {!g && (
          <div role="status" className="absolute inset-0 grid place-items-center text-sm text-storm-90/70">
            <span className="flex items-center gap-2">
              <Icon name="fa-earth-asia" className="animate-pulse text-okr-50" />
              {t(M.loading)}
            </span>
          </div>
        )}

        {g && (
          <>
            {/* ---------- Scene 1: world ---------- */}
            <div className="bm-scene bm-world absolute inset-x-0 top-1/2 -translate-y-1/2" style={{ aspectRatio: `${g.W.w} / ${g.W.h}` }}>
              <svg ref={svgRef} viewBox={`0 0 ${g.W.w} ${g.W.h}`} className="absolute inset-0 size-full" aria-hidden="true">
                <g className="bm-zoom" style={{ transformOrigin: `${g.entry[0]}px ${g.entry[1]}px` }}>
                  <path d={g.W.land} className="fill-storm-30 stroke-storm-20" strokeWidth="0.6" />
                  {Object.entries(g.W.highlight).map(([id, d]) => (
                    <path key={id} d={d} className={`bm-country fill-storm-40 stroke-storm-50 ${tip === id ? "is-on" : ""}`} strokeWidth="0.8" />
                  ))}
                  <path d={g.W.iran} className="fill-okr-50/30 stroke-okr-50" strokeWidth="1.2" />
                  {g.arcs.map((a, i) => (
                    <g key={a.id}>
                      <path d={a.d} pathLength={1} className="bm-arc stroke-okr-50" fill="none" strokeWidth="1.6" style={delay(ARC_START + i * ARC_STAGGER)} />
                      {!reduced && (
                        <circle r="4" className="bm-dot fill-okr-50">
                          <animateMotion begin="indefinite" dur={`${ARC_DRAW}ms`} path={a.d} fill="freeze" calcMode="spline" keyTimes="0;1" keySplines="0.4 0 0.2 1" />
                        </circle>
                      )}
                    </g>
                  ))}
                  <circle cx={g.entry[0]} cy={g.entry[1]} r="5" className="fill-okr-50" />
                </g>
              </svg>

              {/* Origin pins: real buttons so they can be focused; tooltip on hover/focus */}
              {g.pins.map((p) => {
                const open = tip === p.id;
                return (
                  <div key={p.id} className={`absolute ${open ? "z-30" : ""}`} style={{ left: pct(p.xy[0], g.W.w), top: pct(p.xy[1], g.W.h) }}>
                    <button
                      type="button"
                      aria-describedby={open ? `bm-tip-${p.id}` : undefined}
                      onMouseEnter={() => setTip(p.id)}
                      onMouseLeave={() => setTip((x) => (x === p.id ? null : x))}
                      onFocus={() => setTip(p.id)}
                      onBlur={() => setTip((x) => (x === p.id ? null : x))}
                      className="bm-pin absolute left-0 top-0 grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                    >
                      <span className="sr-only">
                        {p.brands.map((b) => b.name).join("، ")}: {t(p.country)}
                      </span>
                      <span aria-hidden="true" className={`block size-3 rounded-full bg-okr-50 ring-4 transition-[box-shadow] ${open ? "ring-white/60" : "ring-okr-50/25"}`} />
                    </button>
                    <span
                      aria-hidden="true"
                      className={`bm-chip latin pointer-events-none absolute hidden whitespace-nowrap rounded-full border border-white/10 bg-storm-20/90 px-2 py-0.5 text-[0.68rem] font-bold text-white sm:block bm-chip--${p.chip}`}
                    >
                      {p.brands.map((b) => b.name).join(" · ")}
                    </span>
                    {open && (
                      <div id={`bm-tip-${p.id}`} role="tooltip" style={tipPos(p.xy[0], p.xy[1], g.W.w, g.W.h)} className="bm-tip absolute z-20 w-56 rounded-2xl border border-white/10 bg-storm-20 p-3 text-start text-xs shadow-[var(--shadow-panel)]">
                        <p className="font-bold text-okr-50">{t(p.country)}</p>
                        <ul className="mt-2 grid gap-1.5">
                          {p.brands.map((b) => (
                            <li key={b.id}>
                              <span className="latin block font-bold text-white">{b.name}</span>
                              <span className="block leading-5 text-storm-90/80">{t(b.products)}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ---------- Scene 2: Iran ---------- */}
            <div className="bm-scene bm-iran absolute inset-y-0 left-1/2 h-full -translate-x-1/2" style={{ aspectRatio: `${g.I.w} / ${g.I.h}` }}>
              <svg viewBox={`0 0 ${g.I.w} ${g.I.h}`} className="absolute inset-0 size-full" aria-hidden="true">
                {g.I.provinces.map((p) => {
                  const hub = hubs.some((h) => h.provinceId === p.id);
                  return <path key={p.id} d={p.d} className={hub ? "fill-storm-40 stroke-okr-50" : "fill-storm-30 stroke-storm-50"} strokeWidth={hub ? 1.4 : 0.7} strokeLinejoin="round" />;
                })}
                <path d={g.I.outline} fill="none" className="stroke-storm-50" strokeWidth="1.4" strokeLinejoin="round" />
                {g.seas.map((s) => (
                  <text key={s.name.en} x={s.xy[0]} y={s.xy[1]} textAnchor="middle" className="fill-storm-90/80 text-[13px] font-bold">
                    {t(s.name)}
                  </text>
                ))}
                {g.lines.map((l, i) => (
                  <g key={l.id}>
                    <path d={l.d} pathLength={1} fill="none" className="bm-line stroke-okr-50" strokeWidth="1.3" style={delay(500 + i * LINE_STAGGER)} />
                    <circle cx={l.xy[0]} cy={l.xy[1]} r="3.2" className="bm-cap fill-storm-90" style={delay(500 + i * LINE_STAGGER + LINE_DRAW * 0.8)} />
                  </g>
                ))}
              </svg>

              {g.hubXY.map((h) => {
                const open = tip === h.id;
                return (
                  <div key={h.id} className={`absolute ${open ? "z-30" : ""}`} style={{ left: pct(h.xy[0], g.I.w), top: pct(h.xy[1], g.I.h) }}>
                    <button
                      type="button"
                      aria-describedby={open ? `bm-tip-${h.id}` : undefined}
                      onMouseEnter={() => setTip(h.id)}
                      onMouseLeave={() => setTip((x) => (x === h.id ? null : x))}
                      onFocus={() => setTip(h.id)}
                      onBlur={() => setTip((x) => (x === h.id ? null : x))}
                      className="absolute left-0 top-0 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
                    >
                      <span className="sr-only">
                        {t(h.city)}: {t(h.role)}
                      </span>
                      <span aria-hidden="true" className="relative grid size-4 place-items-center">
                        <span className="absolute inset-0 animate-ping rounded-full bg-okr-50/70" />
                        <span className={`relative size-4 rounded-full bg-okr-50 ring-4 ${open ? "ring-white/60" : "ring-storm-10/60"}`} />
                      </span>
                    </button>
                    <span aria-hidden="true" className="pointer-events-none absolute start-3 top-2.5 whitespace-nowrap rounded-md bg-storm-10/80 px-1.5 text-[0.75rem] font-extrabold text-white">
                      {t(h.city)}
                    </span>
                    {open && (
                      <div id={`bm-tip-${h.id}`} role="tooltip" style={tipPos(h.xy[0], h.xy[1], g.I.w, g.I.h)} className="bm-tip absolute z-20 w-60 rounded-2xl border border-white/10 bg-storm-20 p-3 text-start text-xs shadow-[var(--shadow-panel)]">
                        <p className="font-bold text-okr-50">
                          {t(h.city)} · {t(h.province)}
                        </p>
                        <p className="mt-1 leading-5 text-white">{t(h.role)}</p>
                      </div>
                    )}
                  </div>
                );
              })}

            </div>
            {/* End state */}
              <div className="bm-total absolute bottom-2 left-2 flex items-center gap-2 rounded-xl border border-white/10 bg-storm-10/85 px-2.5 py-1.5 backdrop-blur sm:bottom-3 sm:left-3 sm:gap-3 sm:rounded-2xl sm:px-3.5 sm:py-2.5" style={delay(500 + capitals.length * LINE_STAGGER + LINE_DRAW)}>
                <span className="text-lg font-extrabold text-okr-50 sm:text-2xl">{num(31)}</span>
                <span className="text-[0.72rem] leading-5 sm:text-[0.8rem]">
                  <span className="hidden font-bold text-white sm:block">{t(M.scene2)}</span>
                  <span className="block text-storm-90/80">
                    {t(M.provinces)} · <span className="text-okr-50">{lang === "fa" ? "نمونه" : "sample"}</span>
                  </span>
                </span>
              </div>
          </>
        )}
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[0.7rem] text-storm-90/70">
        {unknown.length > 0 && (
          <p>
            <span className="latin font-bold">{unknown.map((b) => b.name).join("، ")}</span>: {t(unknown[0].note!)}
          </p>
        )}
        <p>{t(M.credit)}</p>
      </div>
    </div>
  );
}
