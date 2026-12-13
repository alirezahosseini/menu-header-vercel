import { heroSlides } from "../../data/slides";
import { useCarousel } from "../../hooks/useCarousel";
import { Icon } from "../Icon";
import { PlayToggle } from "./PlayToggle";

/** Slider 1 — hero (4 slides): FortiGate, Sophos XGS, NAS storage, specialist services. */
export default function HeroSlider() {
  const c = useCarousel(heroSlides.length, { interval: 6500 });
  const n = heroSlides.length;

  return (
    <section
      aria-roledescription="carousel"
      aria-label="معرفی محصولات و خدمات ماهان شبکه جنوب"
      className="relative isolate overflow-hidden bg-storm-950 text-white"
      {...c.rootProps}
    >
      <h1 className="sr-only">ماهان شبکه جنوب؛ تأمین تجهیزات و راهکارهای امنیت شبکه و ذخیره‌سازی</h1>

      {/* Background: data-centre photo, darkened towards the text side (inline-start in RTL) */}
      <img
        src="/images/hero-datacenter.webp"
        alt=""
        width={1370}
        height={1148}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-l from-storm-950 via-storm-950/85 to-storm-950/40" />
      <div aria-hidden="true" className="hero-grid absolute inset-0 -z-10" />

      <div
        className="mx-auto grid max-w-[1360px] px-4 lg:px-6"
        aria-live={c.playing ? "off" : "polite"}
        {...c.swipeProps}
      >
        {heroSlides.map((s, i) => {
          const active = i === c.index;
          return (
            <div
              key={s.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} از ${n}: ${s.title}`}
              data-active={active || undefined}
              inert={!active}
              className="slide col-start-1 row-start-1 grid items-center gap-10 pb-36 pt-14 lg:min-h-[600px] lg:grid-cols-[1.05fr_1fr] lg:pb-32 lg:pt-16"
            >
              <div className="slide-copy max-w-xl">
                <span className="inline-flex h-8 items-center rounded-full border border-brand-500/35 bg-brand-500/10 px-3.5 text-xs font-bold text-brand-300">
                  {s.eyebrow}
                </span>
                <h2 className="mt-5 text-[1.9rem] font-extrabold leading-[1.45] text-white sm:text-4xl sm:leading-[1.4] lg:text-[2.75rem] lg:leading-[1.35]">
                  {s.title}
                </h2>
                <p className="mt-4 text-base leading-8 text-storm-200 lg:text-lg lg:leading-9">{s.text}</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={s.primary.href}
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand-500 px-6 font-bold text-storm-900 transition-colors hover:bg-brand-400"
                  >
                    {s.primary.label}
                    <Icon name="fa-arrow-left" className="text-sm" />
                  </a>
                  <a
                    href={s.secondary.href}
                    className="inline-flex h-12 items-center rounded-xl border border-white/25 px-6 font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
                  >
                    {s.secondary.label}
                  </a>
                </div>
              </div>

              <div className="slide-media hidden lg:block">
                {s.image ? (
                  <img
                    src={`/images/${s.image.src}.webp`}
                    alt={s.image.alt}
                    width={s.image.w}
                    height={s.image.h}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    className="mx-auto max-h-[380px] w-auto drop-shadow-[0_30px_40px_rgb(0_0_0/0.5)]"
                  />
                ) : (
                  <ol className="grid grid-cols-2 gap-3">
                    {s.steps?.map((st, k) => (
                      <li key={st.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500/15 text-brand-300">
                          <Icon name={st.icon} />
                        </span>
                        <span>
                          <span className="block text-xs font-bold text-brand-300">گام {k + 1}</span>
                          <span className="block text-[0.95rem] font-semibold leading-7">{st.label}</span>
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

      {/* Controls: titled progress tabs + pause + prev/next */}
      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-[1360px] items-end gap-4 px-4 pb-8 lg:px-6">
          <ul className="grid flex-1 grid-cols-4 gap-2 sm:gap-4">
            {heroSlides.map((s, i) => {
              const active = i === c.index;
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => c.go(i)}
                    aria-label={`نمایش اسلاید ${i + 1}: ${s.title}`}
                    aria-current={active || undefined}
                    data-active-dot={active || undefined}
                    className="group flex min-h-11 w-full flex-col justify-end py-2 text-start"
                  >
                    <span className={`mb-2 hidden truncate text-[0.8rem] font-semibold transition-colors sm:block ${active ? "text-white" : "text-storm-300 group-hover:text-white"}`}>
                      {s.eyebrow}
                    </span>
                    <span className="block h-[3px] overflow-hidden rounded-full bg-white/20">
                      <span
                        className="progress-fill block h-full rounded-full bg-brand-500"
                        onAnimationEnd={active ? c.onProgressEnd : undefined}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex shrink-0 items-center gap-1.5">
            <PlayToggle c={c} dark />
            <button type="button" onClick={c.prev} className="grid size-10 place-items-center rounded-full border border-white/20 text-sm text-white hover:bg-white/10">
              <Icon name="fa-chevron-right" label="اسلاید قبلی" />
            </button>
            <button type="button" onClick={c.next} className="grid size-10 place-items-center rounded-full border border-white/20 text-sm text-white hover:bg-white/10">
              <Icon name="fa-chevron-left" label="اسلاید بعدی" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}