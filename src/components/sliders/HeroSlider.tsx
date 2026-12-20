import { lazy, Suspense } from "react";
import { heroSlides } from "../../data/slides";
import { useCarousel } from "../../hooks/useCarousel";
import { ui, useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { ProductImage } from "../ProductImage";
import { PlayToggle } from "./PlayToggle";

/* the map (and its geometry) loads after the hero copy has painted */
const BrandMap = lazy(() => import("./BrandMap"));

/** Home Page sheet §1: hero slider: brand map (value proposition), security, storage, services. Dots + arrows,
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

      {/* Background layers: data-centre photo, tech grid, brand glows */}
      <img src="/images/hero-datacenter.webp" alt="" width={1370} height={1148} fetchPriority="high" className="absolute inset-0 -z-30 h-full w-full object-cover opacity-30" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-linear-to-l from-storm-10 via-storm-10/90 to-storm-10/50 ltr:bg-linear-to-r" />
      <div aria-hidden="true" className="bg-tech-grid absolute inset-0 -z-10 [mask-image:radial-gradient(80%_70%_at_70%_40%,black,transparent)]" />
      <div aria-hidden="true" className="absolute -top-40 end-[-10%] -z-10 size-[640px] rounded-full bg-okr-50/10 blur-3xl" />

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
              className="slide col-start-1 row-start-1 grid items-center gap-8 pb-40 pt-12 sm:pb-36 lg:min-h-[620px] lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:pb-32 lg:pt-14"
            >
              <div className="slide-copy max-w-xl">
                <span className="inline-flex h-8 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 text-xs font-bold text-storm-90 backdrop-blur">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-okr-50 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-okr-50" />
                  </span>
                  <span className={/[A-Za-z]/.test(t(s.eyebrow)) ? "latin" : ""}>{t(s.eyebrow)}</span>
                </span>
                <h2 className="mt-5 text-[1.85rem] font-extrabold leading-[1.45] sm:text-4xl sm:leading-[1.4] lg:text-[2.85rem] lg:leading-[1.3]">
                  {t(s.title)}{" "}
                  <span className="mt-2 block text-[1.35rem] font-bold text-okr-50 sm:text-2xl lg:text-[1.9rem]">{t(s.subtitle)}</span>
                </h2>
                <span aria-hidden="true" className="mt-5 block h-1 w-16 rounded-full bg-okr-50" />
                <p className="mt-4 text-base leading-8 text-storm-90/80 lg:text-[1.05rem] lg:leading-9">{t(s.text)}</p>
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

              <div className={`slide-media relative ${s.map ? "" : s.image ? "order-first lg:order-none" : "hidden lg:block"}`}>
                {s.map ? (
                  <Suspense fallback={<div className="aspect-[7/5] w-full rounded-3xl border border-white/[0.07] bg-storm-10/50" />}>
                    <BrandMap active={active} onReplay={c.restart} />
                  </Suspense>
                ) : s.image ? (
                  <div className="relative grid h-40 place-items-center sm:h-56 lg:aspect-[16/11] lg:h-auto">
                    <div aria-hidden="true" className="hero-glow absolute inset-[6%]" />
                    {/* "floor" reflection line */}
                    <div aria-hidden="true" className="absolute inset-x-[12%] bottom-[14%] h-px bg-linear-to-r from-transparent via-white/25 to-transparent" />
                    <ProductImage
                      id={s.image.src}
                      alt={t(s.image.alt)}
                      eager={i === heroSlides.findIndex((x) => x.image)}
                      className="relative max-h-[78%] w-[92%] object-contain drop-shadow-[0_40px_50px_rgb(0_0_0/0.55)]"
                    />
                  </div>
                ) : (
                  <ol className="grid grid-cols-2 gap-3">
                    {s.steps?.map((st, k) => (
                      <li key={st.label.en} className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm transition-colors hover:border-okr-50/40">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-okr-50/10 text-okr-50 ring-1 ring-okr-50/25">
                          <Icon name={st.icon} />
                        </span>
                        <span>
                          <span className="block text-xs font-bold text-storm-90/70">{num(k)}</span>
                          <span className="block text-[0.95rem] font-semibold leading-7">{t(st.label)}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls: dots (the active one fills as the autoplay timer) + pause + prev/next */}
      <div className="absolute inset-x-0 bottom-0 border-t border-white/[0.06] bg-storm-10/40 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-4 py-4 lg:px-6">
          <ul className="flex items-center gap-2">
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
                    className="group grid h-11 place-items-center px-1"
                  >
                    <span className={`block h-2 overflow-hidden rounded-full transition-[width,background-color] duration-300 ${active ? "w-10 bg-white/20" : "w-2 bg-white/35 group-hover:bg-white/60"}`}>
                      {active && <span key={c.run} className="progress-fill block h-full rounded-full bg-okr-50" onAnimationEnd={c.onProgressEnd} />}
                    </span>
                  </button>
                </li>
              );
            })}
            <li aria-hidden="true" className="ms-2 text-xs font-semibold text-storm-90/70">
              {num(c.index)} / {num(n - 1)}
            </li>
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
