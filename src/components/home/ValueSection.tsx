import { useState } from "react";
import { mapPoints, timeline, values } from "../../data/home";
import { useLang } from "../../i18n";
import { Icon } from "../Icon";
import { SampleTag, SectionHead, container, tabKeys } from "./Section";

/** Home Page sheet §2: Value Proposition. 4 value cards, then the two open options
 *  («نقشه تعاملی توزیع ؟» / «تایم لاین ؟») side by side behind a small toggle. */
export default function ValueSection() {
  const { t, dir } = useLang();
  const [option, setOption] = useState(0);
  const opts = [values.options.map, values.options.timeline];

  return (
    <section aria-labelledby="values-title" className="bg-white py-16 sm:py-20">
      <div className={container}>
        <SectionHead id="values-title" eyebrow={values.eyebrow} title={values.title} />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((v) => (
            <li key={v.title.en} className="group rounded-2xl border border-storm-90 bg-white p-6 transition-shadow hover:shadow-[var(--shadow-card)]">
              <span className="grid size-12 place-items-center rounded-xl bg-okr-90 text-lg text-storm-20 transition-colors group-hover:bg-okr-50">
                <Icon name={v.icon} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-storm-10">{t(v.title)}</h3>
              <p className="mt-2 text-[0.92rem] leading-7 text-storm-40">{t(v.text)}</p>
            </li>
          ))}
        </ul>

        {/* Option A / Option B for the client to choose */}
        <div className="mt-12 rounded-3xl border border-dashed border-storm-50 bg-okr-99 p-4 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="flex items-center gap-2 text-sm font-bold text-storm-30">
              <Icon name="fa-code-compare" className="text-storm-40" />
              {t(values.options.label)}
            </p>
            <div role="tablist" aria-label={t(values.options.label)} className="grid w-full grid-cols-2 rounded-3xl border border-storm-90 bg-white p-1 sm:inline-flex sm:w-auto sm:rounded-full">
              {opts.map((o, i) => (
                <button
                  key={o.tag.en}
                  type="button"
                  role="tab"
                  id={`vp-tab-${i}`}
                  aria-selected={option === i}
                  aria-controls={`vp-panel-${i}`}
                  tabIndex={option === i ? 0 : -1}
                  onClick={() => setOption(i)}
                  onKeyDown={(e) => tabKeys(e, opts.length, option, setOption, dir)}
                  className={`flex flex-col items-center justify-center gap-0.5 rounded-[20px] px-3 py-2 text-[0.85rem] font-bold leading-6 transition-colors sm:h-10 sm:flex-row sm:gap-2 sm:rounded-full sm:px-4 sm:py-0 ${
                    option === i ? "bg-storm-20 text-white" : "text-storm-30 hover:text-storm-40"
                  }`}
                >
                  <span className={option === i ? "text-okr-50" : "text-storm-40"}>{t(o.tag)}</span>
                  {t(o.title)}
                </button>
              ))}
            </div>
          </div>

          <div role="tabpanel" id="vp-panel-0" aria-labelledby="vp-tab-0" hidden={option !== 0} className="mt-5">
            <DistributionMap />
          </div>
          <div role="tabpanel" id="vp-panel-1" aria-labelledby="vp-tab-1" hidden={option !== 1} className="mt-5">
            <Timeline />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Option A: simplified Iran outline with sample distribution points ---------- */

/** Rough country outline (lon, lat), simplified on purpose: an abstract shape, not a survey map */
const OUTLINE: [number, number][] = [
  [44.0, 39.4], [44.8, 39.7], [45.5, 39.0], [46.5, 38.9], [47.9, 39.2], [48.9, 38.4], [49.0, 37.5], [50.3, 37.0],
  [51.5, 36.7], [53.0, 36.8], [54.0, 37.3], [55.4, 37.9], [57.3, 38.2], [59.0, 37.5], [60.4, 36.6], [61.2, 36.6],
  [61.0, 35.5], [60.6, 33.6], [60.9, 31.5], [61.7, 31.4], [61.8, 30.8], [60.9, 29.9], [61.6, 28.6], [62.8, 27.3],
  [63.2, 26.6], [61.6, 25.2], [59.5, 25.4], [57.3, 25.8], [57.0, 27.0], [56.3, 27.2], [54.8, 26.5], [53.5, 26.8],
  [52.0, 27.6], [50.8, 28.9], [50.1, 30.1], [48.9, 30.4], [48.0, 30.0], [47.7, 31.0], [47.4, 32.4], [46.1, 33.0],
  [45.4, 33.9], [45.8, 35.1], [45.0, 35.9], [44.8, 37.2], [44.2, 38.0], [44.0, 39.4],
];
const px = (lon: number) => (lon - 43.5) * 20;
const py = (lat: number) => (40.2 - lat) * 23;
const OUTLINE_D = "M" + OUTLINE.map(([lo, la]) => `${px(lo).toFixed(1)},${py(la).toFixed(1)}`).join("L") + "Z";
const VB = { w: 400, h: 360 };

function DistributionMap() {
  const { t, lang } = useLang();
  const [active, setActive] = useState(mapPoints[0].id);
  const hub = mapPoints.find((p) => p.hub)!;
  const cur = mapPoints.find((p) => p.id === active)!;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center">
      <div className="relative mx-auto w-full max-w-[560px]" style={{ aspectRatio: `${VB.w} / ${VB.h}` }}>
        <svg viewBox={`0 0 ${VB.w} ${VB.h}`} className="absolute inset-0 size-full" aria-hidden="true">
          <defs>
            <pattern id="map-dots" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="1.3" className="fill-storm-50/45" />
            </pattern>
          </defs>
          <path d={OUTLINE_D} className="fill-storm-90 stroke-storm-50" strokeWidth="1.2" strokeLinejoin="round" />
          <path d={OUTLINE_D} fill="url(#map-dots)" />
          {/* routes from the hub */}
          {mapPoints
            .filter((p) => !p.hub)
            .map((p) => (
              <line
                key={p.id}
                x1={px(hub.lon)}
                y1={py(hub.lat)}
                x2={px(p.lon)}
                y2={py(p.lat)}
                strokeDasharray="3 4"
                strokeWidth={p.id === active ? 2 : 1}
                className={`transition-[stroke] ${p.id === active ? "stroke-storm-20" : "stroke-storm-50/70"}`}
              />
            ))}
        </svg>
        {/* Points are real buttons, placed over the SVG in % so they stay keyboard reachable */}
        {mapPoints.map((p) => {
          const on = p.id === active;
          return (
            <button
              key={p.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(p.id)}
              onMouseEnter={() => setActive(p.id)}
              onFocus={() => setActive(p.id)}
              style={{ left: `${(px(p.lon) / VB.w) * 100}%`, top: `${(py(p.lat) / VB.h) * 100}%` }}
              className="group absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full"
            >
              <span className="sr-only">{t(p.name)}</span>
              <span
                aria-hidden="true"
                className={`relative grid place-items-center rounded-full ring-4 transition-all ${
                  p.hub ? "size-5" : "size-3.5"
                } ${on ? "bg-okr-50 ring-storm-20" : "bg-storm-20 ring-white group-hover:bg-okr-50"}`}
              >
                {on && <span className="absolute inset-0 animate-ping rounded-full bg-okr-50/70 motion-reduce:hidden" />}
              </span>
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-full mt-0.5 whitespace-nowrap rounded-md px-1.5 text-[0.7rem] font-bold ${
                  on ? "bg-storm-20 text-white" : "text-storm-30"
                }`}
              >
                {t(p.name)}
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl bg-storm-20 p-6 text-white on-dark" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-bold text-okr-50">{t(values.options.map.title)}</p>
          <SampleTag dark />
        </div>
        <p className="mt-4 text-2xl font-extrabold">{t(cur.name)}</p>
        <p className="mt-1 text-storm-90/80">{t(cur.kind)}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-xl bg-white/[0.06] p-3">
            <dt className="text-storm-90/70">{lang === "fa" ? "نقاط توزیع" : "Distribution points"}</dt>
            <dd className="mt-1 text-xl font-bold">{lang === "fa" ? "۹" : "9"}</dd>
          </div>
          <div className="rounded-xl bg-white/[0.06] p-3">
            <dt className="text-storm-90/70">{lang === "fa" ? "ارسال از" : "Ships from"}</dt>
            <dd className="mt-1 text-xl font-bold">{t(hub.name)}</dd>
          </div>
        </dl>
        <p className="mt-5 text-xs leading-6 text-storm-90/70">
          {lang === "fa"
            ? "روی هر نقطه بروید تا نوع حضور در آن شهر نمایش داده شود. شهرها و تعداد نقاط نمونه است."
            : "Hover or focus a point to see what's there. Cities and counts are samples."}
        </p>
      </div>
    </div>
  );
}

/* ---------- Option B: company timeline ---------- */
function Timeline() {
  const { t, lang } = useLang();
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-bold text-storm-30">{t(values.options.timeline.title)}</p>
        <SampleTag />
      </div>
      <ol className="relative mt-6 grid gap-6 md:grid-cols-5 md:gap-4">
        <span aria-hidden="true" className="absolute inset-y-0 start-[9px] w-0.5 bg-storm-90 md:inset-x-0 md:top-[9px] md:bottom-auto md:h-0.5 md:w-auto" />
        {timeline.map((m, i) => (
          <li key={m.year.en} className="relative ps-9 md:ps-0 md:pt-9">
            <span
              aria-hidden="true"
              className={`absolute start-0 top-0 grid size-5 place-items-center rounded-full ring-4 ring-okr-99 ${
                i === timeline.length - 1 ? "bg-okr-50" : "bg-storm-20"
              }`}
            />
            <p className="text-xl font-extrabold text-storm-10">{t(m.year)}</p>
            <p className="mt-1 font-bold text-storm-20">{t(m.title)}</p>
            <p className="mt-1 text-sm leading-7 text-storm-40">{t(m.text)}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-xs text-storm-40">
        {lang === "fa" ? "سال‌ها و رویدادها نمونه است و با تاریخچه واقعی شرکت جایگزین می‌شود." : "Years and events are samples, to be replaced with the real company history."}
      </p>
    </div>
  );
}
