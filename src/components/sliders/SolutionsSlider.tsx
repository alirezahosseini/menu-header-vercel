import { menu, products, type Product } from "../../data/menu";
import { solutionSlides } from "../../data/slides";
import { useCarousel } from "../../hooks/useCarousel";
import { ui, useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { ProductImage } from "../ProductImage";
import { PlayToggle } from "./PlayToggle";

const solutionsMenu = menu.find((m) => m.id === "solutions");
const solutionGroups = solutionsMenu?.type === "mega" ? solutionsMenu.groups : [];
const productById = products as Record<string, Product>;

/** Slider 2: solutions (4 slides). Chips reuse the «راهکارها» menu links and the visual
 *  shows the related products, so menu, slider and catalogue can never disagree. */
export default function SolutionsSlider() {
  const { t, href, dir, lang } = useLang();
  const c = useCarousel(solutionSlides.length, { interval: 8000, dir });
  const n = solutionSlides.length;
  const num = (i: number) => (i + 1).toLocaleString(lang === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 });

  return (
    <section aria-labelledby="solutions-title" className="bg-storm-50 py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-4 lg:px-6">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-brand-700">
              <span className="h-px w-6 bg-brand-500" />
              {lang === "fa" ? "راهکارها" : "Solutions"}
            </span>
            <h2 id="solutions-title" className="mt-3 text-2xl font-extrabold leading-[1.5] text-storm-900 lg:text-[2rem]">
              {lang === "fa" ? "راهکارهای یکپارچه برای زیرساخت فناوری اطلاعات سازمان" : "Integrated solutions for your IT infrastructure"}
            </h2>
          </div>
          <a href={href("/solutions/")} className="group inline-flex items-center gap-2 font-bold text-brand-700">
            {lang === "fa" ? "همه راهکارها" : "All solutions"}
            <DirIcon className="text-xs" />
          </a>
        </div>

        <div
          aria-roledescription="carousel"
          aria-label={lang === "fa" ? "راهکارهای ماهان شبکه جنوب" : "Manetco solutions"}
          className="grid gap-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-8"
          {...c.rootProps}
        >
          {/* Titled slide picker: vertical on desktop, scrollable row on mobile */}
          <ul className="-mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0">
            {solutionSlides.map((s, i) => {
              const active = i === c.index;
              return (
                <li key={s.id} className="shrink-0 snap-start lg:shrink">
                  <button
                    type="button"
                    onClick={() => c.go(i)}
                    aria-label={`${t(ui.show)} ${t(ui.slide)} ${num(i)}: ${t(s.title)}`}
                    aria-current={active || undefined}
                    data-active-dot={active || undefined}
                    className={`relative flex w-full items-center gap-4 overflow-hidden rounded-2xl px-5 py-4 text-start transition-[background-color,box-shadow] ${
                      active ? "bg-white shadow-card" : "hover:bg-white/70"
                    }`}
                  >
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl transition-colors ${active ? "bg-storm-950 text-brand-400" : "bg-white text-storm-500 ring-1 ring-storm-200"}`}>
                      <Icon name={s.icon} />
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-xs font-bold ${active ? "text-brand-700" : "text-muted"}`}>{num(i)}</span>
                      <span className={`block whitespace-nowrap font-bold lg:whitespace-normal ${active ? "text-storm-900" : "text-storm-700"}`}>{t(s.title)}</span>
                    </span>
                    <span className="absolute inset-x-5 bottom-0 h-[3px] overflow-hidden rounded-full">
                      <span className="progress-fill block h-full bg-brand-500" onAnimationEnd={active ? c.onProgressEnd : undefined} />
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="min-w-0">
            <div className="grid overflow-hidden rounded-3xl border border-storm-100 bg-white shadow-card" aria-live={c.playing ? "off" : "polite"} {...c.swipeProps}>
              {solutionSlides.map((s, i) => {
                const active = i === c.index;
                const links = solutionGroups[s.menuGroup]?.items ?? [];
                const related = s.products.map((id) => productById[id]).filter(Boolean);
                return (
                  <div
                    key={s.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${num(i)} ${t(ui.of)} ${num(n - 1)}: ${t(s.title)}`}
                    data-active={active || undefined}
                    inert={!active}
                    className="slide @container col-start-1 row-start-1"
                  >
                    <div className="grid @3xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
                      <div className="slide-copy flex flex-col p-7 @3xl:p-10">
                        <h3 className="text-xl font-extrabold text-storm-900 @3xl:text-2xl">{t(s.title)}</h3>
                        <p className="mt-3 leading-8 text-muted">{t(s.text)}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {links.map((l) => (
                            <li key={l.href}>
                              <a
                                href={href(l.href)}
                                className="inline-flex min-h-9 items-center rounded-full border border-storm-200 px-3.5 text-sm text-storm-700 transition-colors hover:border-brand-500 hover:bg-brand-50 hover:text-storm-900"
                              >
                                {t(l.label)}
                              </a>
                            </li>
                          ))}
                        </ul>
                        <a
                          href={href(s.href)}
                          className="mt-8 inline-flex h-12 items-center gap-2 self-start rounded-xl bg-storm-950 px-6 font-bold text-white transition-colors hover:bg-storm-800"
                        >
                          {lang === "fa" ? "مشاهده راهکار" : "Explore the solution"}
                          <DirIcon className="text-sm text-brand-400" />
                        </a>
                      </div>

                      {/* Visual: orbit + related products (dark, IT style) */}
                      <div className="slide-media relative order-first grid min-h-64 place-items-center overflow-hidden bg-storm-950 p-8 @3xl:order-none">
                        <div aria-hidden="true" className="bg-tech-grid absolute inset-0 [mask-image:radial-gradient(circle_at_center,black,transparent_75%)]" />
                        <div aria-hidden="true" className="orbit orbit-spin absolute size-[340px]" />
                        <div aria-hidden="true" className="orbit absolute size-[220px] opacity-70" />
                        <div aria-hidden="true" className="absolute size-40 rounded-full bg-brand-500/15 blur-2xl" />
                        <span className="relative grid size-16 place-items-center rounded-2xl bg-brand-500 text-2xl text-storm-950 shadow-[0_0_40px_color-mix(in_oklch,var(--color-brand-500)_50%,transparent)]">
                          <Icon name={s.icon} />
                        </span>
                        <ul className="relative mt-6 flex flex-wrap justify-center gap-3">
                          {related.map((p) => (
                            <li key={p.id}>
                              <a href={href(p.href)} className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-1.5 pe-3 backdrop-blur transition-colors hover:border-brand-500/60">
                                <span className="grid h-10 w-14 place-items-center rounded-lg bg-white">
                                  <ProductImage id={p.image} className="max-h-[80%] w-[85%] object-contain" />
                                </span>
                                <span className="latin text-sm font-bold text-white">{p.name}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm font-bold text-muted" aria-hidden="true">
                <span className="text-storm-900">{num(c.index)}</span> / {num(n - 1)}
              </p>
              <div className="flex items-center gap-1.5">
                <PlayToggle c={c} />
                <button type="button" onClick={c.prev} className="grid size-10 place-items-center rounded-full border border-storm-200 text-sm text-storm-700 hover:bg-white">
                  <DirIcon to="back" kind="chevron" label={t(ui.prev)} />
                </button>
                <button type="button" onClick={c.next} className="grid size-10 place-items-center rounded-full border border-storm-200 text-sm text-storm-700 hover:bg-white">
                  <DirIcon kind="chevron" label={t(ui.next)} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
