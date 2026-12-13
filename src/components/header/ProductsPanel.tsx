import { useRef, useState, type KeyboardEvent } from "react";
import type { MenuItem, Product, ProductCategory } from "../../data/menu";
import { ui, useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { ProductImage } from "../ProductImage";

type Products = Extract<MenuItem, { type: "products" }>;

/**
 * Products mega panel: dark category rail (vertical tabs) + product cards with real
 * product photography. The rail sits beside the content, so moving the pointer from a
 * tab to its products never crosses another tab: hover can switch tabs instantly with
 * no "diagonal problem". Keyboard follows the APG Tabs pattern (roving tabindex, ↑/↓).
 */
export function ProductsPanel({ item, open, onNavigate }: { item: Products; open: boolean; onNavigate: () => void }) {
  const { t, href, lang } = useLang();
  const tabs = item.categories.filter((c) => c.products.length > 0);
  const links = item.categories.filter((c) => c.products.length === 0);
  const [active, setActive] = useState(tabs[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const cat = tabs.find((c) => c.id === active) ?? tabs[0];
  const count = (c: ProductCategory) => c.products.length + (c.sections?.reduce((n, s) => n + s.products.length, 0) ?? 0);

  const onTabKey = (e: KeyboardEvent) => {
    const i = tabs.findIndex((c) => c.id === active);
    let n: number | null = null;
    if (e.key === "ArrowDown") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowUp") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    if (n === null) return;
    e.preventDefault();
    e.stopPropagation();
    setActive(tabs[n].id);
    tabRefs.current[tabs[n].id]?.focus();
  };

  return (
    <div
      id={`panel-${item.id}`}
      data-state={open ? "open" : "closed"}
      className="nav-panel absolute inset-x-0 top-full px-4 pt-2 lg:px-6"
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) onNavigate();
      }}
    >
      <div className="panel-card mx-auto grid max-h-[calc(100dvh-120px)] max-w-[1312px] grid-cols-[300px_minmax(0,1fr)] overflow-y-auto overscroll-contain rounded-3xl bg-white text-storm-800 shadow-panel ring-1 ring-white/10">
        {/* ---------- Category rail ---------- */}
        <div className="relative flex flex-col overflow-hidden bg-storm-900 px-4 pb-5 pt-6 text-white">
          <div aria-hidden="true" className="bg-tech-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(120%_80%_at_0%_0%,black,transparent_70%)]" />
          <p className="relative mb-3 px-3 text-xs font-bold text-storm-400">{t(item.intro)}</p>

          <div role="tablist" aria-orientation="vertical" aria-label={t(item.label)} className="relative space-y-1" onKeyDown={onTabKey}>
            {tabs.map((c) => {
              const selected = c.id === cat.id;
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    tabRefs.current[c.id] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls={`tabpanel-${c.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(c.id)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(c.id)}
                  onFocus={() => setActive(c.id)}
                  className="cat-tab"
                >
                  <span className="cat-icon grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-[0.85rem] text-brand-400 transition-colors">
                    <Icon name={c.icon} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.9rem] font-bold leading-6">{t(c.title)}</span>
                    <span className="block text-xs text-storm-400">
                      {count(c).toLocaleString(lang === "fa" ? "fa-IR" : "en-US")} {lang === "en" && count(c) === 1 ? "product" : t(ui.products)}
                    </span>
                  </span>
                  <DirIcon kind="chevron" className={`text-[0.6rem] transition-opacity ${selected ? "opacity-100 text-brand-400" : "opacity-0"}`} />
                </button>
              );
            })}
          </div>

          {/* Categories with no products yet: plain links, not tabs */}
          {links.length > 0 && (
            <ul className="relative mt-1 space-y-1 border-t border-white/10 pt-2">
              {links.map((c) => (
                <li key={c.id}>
                  <a href={href(c.href)} data-new={c.isNew || undefined} className="cat-tab">
                    <span className="cat-icon grid size-9 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-[0.85rem] text-storm-300">
                      <Icon name={c.icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[0.9rem] font-bold leading-6">{t(c.title)}</span>
                      <span className="block text-xs text-storm-400">{t(ui.comingSoon)}</span>
                    </span>
                    <DirIcon className="text-[0.65rem] text-storm-400" />
                  </a>
                </li>
              ))}
            </ul>
          )}

          {/* Sizing-advice spotlight, kept in the rail so products get the full width */}
          {item.feature.kind === "cta" && (
            <div className="glow-border relative mt-auto rounded-2xl bg-white/[0.04] p-4">
              <p className="text-xs font-bold text-brand-400">{t(item.feature.eyebrow)}</p>
              <p className="mt-1.5 text-[0.9rem] font-bold leading-7">{t(item.feature.title)}</p>
              <a
                href={href(item.feature.cta.href)}
                className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl bg-brand-500 px-4 text-[0.82rem] font-bold text-storm-950 transition-colors hover:bg-brand-400"
              >
                {t(item.feature.cta.label)}
                <DirIcon className="text-[0.7rem]" />
              </a>
            </div>
          )}

          <div className="relative pt-3">
            <a
              href={href(item.all.href)}
              className="group flex h-11 items-center justify-between rounded-xl border border-white/15 px-4 text-sm font-bold text-white transition-colors hover:border-brand-500 hover:text-brand-300"
            >
              {t(item.all.label)}
              <DirIcon className="text-xs" />
            </a>
          </div>
        </div>

        {/* ---------- Active category ---------- */}
        <div className="min-w-0 px-8 pb-8 pt-7">
          <div
            key={cat.id}
            id={`tabpanel-${cat.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${cat.id}`}
            className="cat-panel min-w-0"
          >
            <div className="mb-5 flex items-end justify-between gap-6">
              <div>
                <h2 className="text-[1.15rem] font-extrabold text-storm-900">{t(cat.title)}</h2>
                <p className="mt-1 max-w-xl text-sm leading-6 text-muted">{t(cat.summary)}</p>
              </div>
              <a
                href={href(cat.href)}
                className="inline-flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-50"
              >
                {t(ui.viewCategory)}
                <DirIcon className="text-xs" />
              </a>
            </div>

            <ul className={`product-grid grid gap-3 ${gridFor(cat.products.length)}`}>
              {cat.products.map((p) => (
                <li key={p.id} className="@container">
                  <ProductCard p={p} layout={cat.products.length <= 2 ? "row" : "stack"} />
                </li>
              ))}
            </ul>

            {cat.sections && (
              <div className="mt-6 grid grid-cols-2 gap-3">
                {cat.sections.map((s) => (
                  <section key={s.title.en} aria-label={t(s.title)}>
                    <h3 className="mb-2 flex items-center gap-2 text-xs font-bold text-muted">
                      <span className="h-px w-4 bg-storm-200" />
                      {t(s.title)}
                    </h3>
                    <ul className="product-grid grid gap-3">
                      {s.products.map((p) => (
                        <li key={p.id} className="@container">
                          <ProductCard p={p} layout="row" size="sm" />
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

function gridFor(n: number) {
  if (n >= 4) return "grid-cols-4";
  if (n === 2) return "grid-cols-2";
  return "grid-cols-1 max-w-xl";
}

/**
 * Product card. Container queries pick the layout from the card's OWN width (not the
 * viewport): `row` cards switch to a horizontal layout once their box is ≥ 20rem wide.
 */
function ProductCard({ p, layout = "stack", size = "md" }: { p: Product; layout?: "stack" | "row"; size?: "sm" | "md" }) {
  const { t, href } = useLang();
  const row = layout === "row";
  return (
    <a
      href={href(p.href)}
      data-new={p.isNew || undefined}
      className={`product-card group flex h-full flex-col overflow-hidden rounded-2xl border border-storm-100 bg-white ${row ? "@xs:flex-row @xs:items-stretch" : ""}`}
    >
      <span
        className={`product-stage relative grid shrink-0 place-items-center overflow-hidden ${
          row ? (size === "sm" ? "aspect-[2/1] @xs:aspect-auto @xs:w-[38%]" : "aspect-[4/3] @xs:aspect-auto @xs:min-h-44 @xs:w-[46%]") : "aspect-[4/3]"
        }`}
      >
        <ProductImage id={p.image} className="max-h-[76%] w-[80%] object-contain" />
        <span className="card-arrow absolute end-3 top-3 grid size-7 place-items-center rounded-full bg-brand-500 text-[0.6rem] text-storm-950">
          <DirIcon />
        </span>
      </span>
      <span className="flex flex-1 p-4 @xs:self-center">
        <span className="min-w-0">
          <span className="latin block text-[0.68rem] font-semibold uppercase tracking-wider text-muted">{p.vendor}</span>
          <span className={`latin mt-0.5 block font-extrabold text-storm-900 ${size === "sm" ? "text-base" : "text-[1.05rem]"}`}>{p.name}</span>
          <span className="mt-1 block text-[0.82rem] leading-6 text-muted">{t(p.desc)}</span>
        </span>
      </span>
    </a>
  );
}