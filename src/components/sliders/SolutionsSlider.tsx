import { menu } from "../../data/menu";
import { solutionSlides } from "../../data/slides";
import { useCarousel } from "../../hooks/useCarousel";
import { Icon } from "../Icon";
import { PlayToggle } from "./PlayToggle";

const solutionsMenu = menu.find((m) => m.id === "solutions");
const solutionGroups = solutionsMenu?.type === "mega" ? solutionsMenu.groups : [];

/** Slider 2 — solutions (4 slides). The chips reuse the "راهکارها" menu links, so the
 *  slider and the mega menu can never disagree. */
export default function SolutionsSlider() {
  const c = useCarousel(solutionSlides.length, { interval: 8000 });
  const n = solutionSlides.length;

  return (
    <section aria-labelledby="solutions-title" className="bg-storm-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 lg:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-bold text-brand-700">راهکارها</span>
            <h2 id="solutions-title" className="mt-2 text-balance text-2xl font-extrabold leading-[1.5] text-storm-900 lg:text-[2rem]">
              راهکارهای یکپارچه برای زیرساخت فناوری اطلاعات سازمان
            </h2>
          </div>
          <a href="/solutions/" className="group inline-flex items-center gap-2 font-semibold text-brand-700">
            همه راهکارها
            <Icon name="fa-arrow-left" className="text-xs transition-transform group-hover:-translate-x-1" />
          </a>
        </div>

        <div
          aria-roledescription="carousel"
          aria-label="راهکارهای ماهان شبکه جنوب"
          className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-8"
          {...c.rootProps}
        >
          {/* Titled slide picker: vertical on desktop, scrollable row on mobile */}
          <ul className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {solutionSlides.map((s, i) => {
              const active = i === c.index;
              return (
                <li key={s.id} className="shrink-0 snap-start lg:shrink">
                  <button
                    type="button"
                    onClick={() => c.go(i)}
                    aria-label={`نمایش اسلاید ${i + 1}: ${s.title}`}
                    aria-current={active || undefined}
                    data-active-dot={active || undefined}
                    className={`relative block w-full overflow-hidden rounded-2xl px-5 py-4 text-start transition-all ${
                      active ? "bg-white shadow-[0_8px_24px_-12px_rgb(17_28_35/0.25)]" : "hover:bg-white/60"
                    }`}
                  >
                    <span className="flex items-center gap-4">
                      <span className={`text-sm font-bold tabular-nums ${active ? "text-brand-700" : "text-muted"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span>
                        <span className={`block whitespace-nowrap font-bold lg:whitespace-normal ${active ? "text-storm-900" : "text-storm-700"}`}>{s.title}</span>
                        <span className="ltr hidden text-xs text-muted lg:block">{s.en}</span>
                      </span>
                    </span>
                    <span className="absolute inset-x-5 bottom-0 h-[3px] overflow-hidden rounded-full">
                      <span className="progress-fill block h-full bg-brand-500" onAnimationEnd={active ? c.onProgressEnd : undefined} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div>
            <div
              className="grid overflow-hidden rounded-3xl border border-storm-100 bg-white"
              aria-live={c.playing ? "off" : "polite"}
              {...c.swipeProps}
            >
              {solutionSlides.map((s, i) => {
                const active = i === c.index;
                const links = solutionGroups[s.menuGroup]?.items ?? [];
                return (
                  <div
                    key={s.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} از ${n}: ${s.title}`}
                    data-active={active || undefined}
                    inert={!active}
                    className="slide col-start-1 row-start-1 grid md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
                  >
                    <div className="slide-copy flex flex-col p-7 lg:p-10">
                      <h3 className="text-xl font-extrabold text-storm-900 lg:text-2xl">{s.title}</h3>
                      <p className="mt-3 leading-8 text-muted">{s.text}</p>
                      <ul className="mt-6 flex flex-wrap gap-2" aria-label={`زیرمجموعه‌های ${s.title}`}>
                        {links.map((l) => (
                          <li key={l.href}>
                            <a
                              href={l.href}
                              className="inline-flex min-h-9 items-center rounded-full border border-storm-200 px-3.5 text-sm text-storm-700 transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-storm-900"
                            >
                              {l.label}
                            </a>
                          </li>
                        ))}
                      </ul>
                      <a
                        href={s.href}
                        className="mt-8 inline-flex h-12 items-center gap-2 self-start rounded-xl bg-storm-800 px-6 font-bold text-white transition-colors hover:bg-storm-700"
                      >
                        مشاهده راهکار
                        <Icon name="fa-arrow-left" className="text-sm" />
                      </a>
                    </div>
                    <div className="slide-media relative order-first grid min-h-56 place-items-center bg-storm-100 p-8 md:order-none">
                      <img
                        src={`/images/${s.image.src}.webp`}
                        alt={s.image.alt}
                        width={s.image.w}
                        height={s.image.h}
                        loading="lazy"
                        decoding="async"
                        className="max-h-72 w-auto drop-shadow-[0_24px_30px_rgb(17_28_35/0.25)]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-muted" aria-hidden="true">
                {c.index + 1} / {n}
              </p>
              <div className="flex items-center gap-1.5">
                <PlayToggle c={c} />
                <button type="button" onClick={c.prev} className="grid size-10 place-items-center rounded-full border border-storm-200 text-sm text-storm-700 hover:bg-white">
                  <Icon name="fa-chevron-right" label="راهکار قبلی" />
                </button>
                <button type="button" onClick={c.next} className="grid size-10 place-items-center rounded-full border border-storm-200 text-sm text-storm-700 hover:bg-white">
                  <Icon name="fa-chevron-left" label="راهکار بعدی" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}