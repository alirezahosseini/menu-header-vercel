import { lazy, Suspense, type CSSProperties } from "react";
import { heroSlides } from "../../data/slides";
import { useCarousel } from "../../hooks/useCarousel";
import { ui, useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { ProductImage } from "../ProductImage";
import { HeroLiquid } from "./HeroLiquid";
import { PlayToggle } from "./PlayToggle";

/* the map (and its geometry) loads after the hero copy has painted */
const BrandMap = lazy(() => import("./BrandMap"));

/** Home Page sheet §1: hero slider: brand map (value proposition), security, storage, services. The pictures
 *  stand on one yellow liquid (HeroLiquid) that takes a new shape on each slide. Named tabs + arrows,
 *  autoplay that pauses on hover/focus and is off with prefers-reduced-motion. */
export default function HeroSlider() {
  const { t, href, dir, lang } = useLang();
  const c = useCarousel(heroSlides.length, { interval: 7000, dir, durations: heroSlides.map((s) => s.duration) });
  const n = heroSlides.length;
  const num = (i: number) => (i + 1).toLocaleString(lang === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 });

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === "fa" ? "معرفی محصولات و خدمات" : "Featured products and services"}
      className="on-dark relative isolate overflow-hidden bg-storm-10 text-white"
      {...c.rootProps}
    >
      <h1 className="sr-only">
        {lang === "fa"
          ? "ماهان شبکه جنوب؛ تامین تجهیزات و راهکارهای امنیت شبکه و ذخیره‌سازی"
          : "Manetco: network security and storage products, solutions and services"}
      </h1>

      <div className="hero-stage relative isolate">
      <HeroLiquid index={c.index} />
      <div className="mx-auto grid max-w-[1360px] px-4 lg:px-6" aria-live={c.playing ? "off" : "polite"} {...c.swipeProps}>
        {heroSlides.map((s, i) => {
          const active = i === c.index;
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${num(i)} ${t(ui.of)} ${num(n - 1)}: ${t(s.title)}`}
              data-active={active || undefined}
              inert={!active}
              className="slide col-start-1 row-start-1 grid items-center gap-10 pb-10 pt-5 lg:grid-cols-[1fr_1.08fr] lg:gap-14 lg:py-10"
            >
              <div className="slide-copy max-w-xl self-start lg:self-center">
                <p className={`text-sm font-bold text-storm-90/85 sm:text-base ${/[A-Za-z]/.test(t(s.eyebrow)) ? "latin" : ""}`}>{t(s.eyebrow)}</p>
                <h2 className="mt-3 text-[2rem] font-extrabold leading-[1.45] sm:text-[2.6rem] xl:text-[3.4rem] xl:leading-[1.35]">
                  {t(s.title)}{" "}
                  <span className="mt-2 block text-[1.35rem] font-bold leading-[1.6] text-okr-50 sm:text-2xl xl:text-[1.9rem]">{t(s.subtitle)}</span>
                </h2>
                <p className="mt-4 text-base leading-8 text-storm-90/85 lg:text-[1.05rem] lg:leading-9">{t(s.text)}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={href(s.primary.href)} className="group inline-flex h-12 items-center gap-2 rounded-full bg-okr-50 px-6 font-bold text-storm-10 transition-colors hover:bg-okr-40">
                    {t(s.primary.label)}
                    <DirIcon className="text-sm" />
                  </a>
                  {s.secondary && (
                    <a
                      href={href(s.secondary.href)}
                      data-consult={s.secondary.consult || undefined}
                      className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/5"
                    >
                      {t(s.secondary.label)}
                    </a>
                  )}
                </div>
              </div>

              <div className="slide-media relative order-first lg:order-none">
                {s.map ? (
                  <Suspense fallback={<div className="aspect-[7/5] w-full" />}>
                    <BrandMap active={active} onReplay={c.restart} />
                  </Suspense>
                ) : s.image ? (
                  <ProductImage
                    id={s.image.src}
                    alt={t(s.image.alt)}
                    eager={i === heroSlides.findIndex((x) => x.image)}
                    className="hero-product"
                  />
                ) : (
                  <ol className="hero-steps">
                    {s.steps?.map((st, k) => (
                      <li key={st.label.en} style={{ "--i": k } as CSSProperties}>
                        <a href={href(st.href)} className="hero-step">
                          <span className="hero-step-icon"><Icon name={st.icon} /></span>
                          <span className="block text-sm font-extrabold leading-6 sm:text-base">{t(st.label)}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          );
        })}
      </div>

      </div>

      {/* Controls: a named tab per slide (its line fills as the autoplay timer) + pause + prev/next */}
      <div className="relative bg-storm-10">
        <div className="mx-auto flex max-w-[1360px] items-center gap-4 px-4 py-4 lg:gap-10 lg:px-6">
          <ul className="grid min-w-0 flex-1 grid-cols-4 gap-2 sm:gap-4">
            {heroSlides.map((s, i) => {
              const active = i === c.index;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => c.go(i)}
                    aria-label={`${t(ui.show)} ${t(ui.slide)} ${num(i)}: ${t(s.title)}`}
                    aria-current={active || undefined}
                    data-active-dot={active || undefined}
                    className={`group grid min-h-11 w-full content-center gap-2.5 text-start transition-colors ${active ? "text-white" : "text-storm-90/75 hover:text-white"}`}
                  >
                    <span className="block h-1 overflow-hidden rounded-full bg-white/20 transition-colors group-hover:bg-white/35">
                      {active && <span key={c.run} className="progress-fill block h-full rounded-full bg-okr-50" onAnimationEnd={c.onProgressEnd} />}
                    </span>
                    <span className="hidden text-sm font-bold sm:block lg:text-base">{t(s.tab)}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex shrink-0 items-center gap-1.5">
            <PlayToggle c={c} dark />
            <button type="button" onClick={c.prev} className="grid size-10 place-items-center rounded-full border border-white/15 text-sm text-white hover:bg-white/10">
              <DirIcon to="back" kind="chevron" label={t(ui.prev)} />
            </button>
            <button type="button" onClick={c.next} className="grid size-10 place-items-center rounded-full border border-white/15 text-sm text-white hover:bg-white/10">
              <DirIcon kind="chevron" label={t(ui.next)} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
