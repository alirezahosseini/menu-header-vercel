import { useDeferredValue, useMemo, useState } from "react";
import { catalog, type CatalogItem } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { ProductImage } from "../ProductImage";
import { SectionHead, btn, chip, container, digits } from "./Section";

const norm = (s: string) =>
  s
    .toLowerCase()
    .replace(/[‌\s\-_+]+/g, "")
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک");

const haystack = (p: CatalogItem) => norm([p.model, p.brandLabel.fa, p.brandLabel.en, p.desc.fa, p.desc.en, p.tags].join(" "));

/** Home Page sheet §4: Products & Technologies. Search (name/brand/model/…), brand chips,
 *  live result count, product cards, «مقایسه محصولات» and «استعلام محصول». */
export default function ProductsSection() {
  const { t, href, lang } = useLang();
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("all");
  const q = norm(useDeferredValue(query));

  const brandIds = useMemo(() => [...new Set(catalog.items.map((p) => p.brand))], []);
  const shown = catalog.items.filter((p) => (brand === "all" || p.brand === brand) && (!q || haystack(p).includes(q)));

  return (
    <section aria-labelledby="products-title" className="bg-white py-16 sm:py-20">
      <div className={container}>
        <SectionHead
          id="products-title"
          title={catalog.title}
          actions={
            <a href={href("/compare/")} className={btn.link}>
              <Icon name="fa-code-compare" className="text-storm-50" />
              {t(catalog.compare)}
              <DirIcon kind="chevron" className="text-xs" />
            </a>
          }
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,420px)_1fr] lg:items-center">
          <div role="search">
            <label htmlFor="product-search" className="sr-only">
              {t(catalog.searchLabel)}
            </label>
            <div className="relative">
              <Icon name="fa-magnifying-glass" className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-storm-50" />
              <input
                id="product-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(catalog.search)}
                autoComplete="off"
                className="h-12 w-full rounded-full border border-storm-90 bg-white pe-4 ps-11 text-storm-10 placeholder:text-storm-40 focus:border-storm-40"
              />
            </div>
          </div>
          <div role="group" aria-label={t(catalog.filterLabel)} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
            <button type="button" aria-pressed={brand === "all"} onClick={() => setBrand("all")} className={chip(brand === "all")}>
              {t(catalog.all)}
            </button>
            {brandIds.map((b) => (
              <button key={b} type="button" aria-pressed={brand === b} onClick={() => setBrand(b)} className={chip(brand === b)}>
                {t(catalog.brands[b as keyof typeof catalog.brands])}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 text-sm text-storm-40">
          <p role="status">{t(catalog.count(digits(shown.length, lang)))}</p>
          <p>{t(catalog.note)}</p>
        </div>

        {shown.length > 0 ? (
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {shown.map((p) => (
              <li key={p.id}>
                <article className="group flex h-full flex-col rounded-2xl border border-storm-90 bg-white p-3 transition-[box-shadow,translate] hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] sm:p-4">
                  <div className="product-stage grid aspect-[4/3] place-items-center rounded-xl">
                    {p.image ? (
                      <ProductImage id={p.image} alt="" className="max-h-[78%] w-[82%] object-contain transition-transform duration-500 group-hover:scale-105" />
                    ) : (
                      <span className="grid size-16 place-items-center rounded-2xl bg-storm-20 text-2xl text-okr-50">
                        <Icon name="fa-shield-virus" />
                      </span>
                    )}
                  </div>
                  <p className="mt-4 text-xs font-bold text-storm-40">{t(p.brandLabel)}</p>
                  <h3 className="latin mt-1 font-extrabold text-storm-10">{p.model}</h3>
                  <p className="mt-1 flex-1 text-sm leading-6 text-storm-40">{t(p.desc)}</p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-storm-90 pt-3">
                    <a href={href(`/product/${p.id}/`)} className="text-sm font-bold text-storm-30 hover:text-storm-40 hover:underline">
                      {t(catalog.details)}
                      <span className="sr-only"> {p.model}</span>
                    </a>
                    <a
                      href={href(`/rfq/?product=${encodeURIComponent(p.model)}`)}
                      aria-label={`${t(catalog.inquiry)}: ${p.model}`}
                      className="grid size-9 place-items-center rounded-full bg-okr-90 text-sm text-storm-20 transition-colors hover:bg-okr-50"
                    >
                      <Icon name="fa-file-invoice" />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-4 grid place-items-center rounded-2xl border border-dashed border-storm-50 px-6 py-14 text-center">
            <Icon name="fa-box-open" className="text-3xl text-storm-50" />
            <p className="mt-4 font-bold text-storm-10">{t(catalog.none)}</p>
            <p className="mt-1 text-storm-40">{t(catalog.noneHint)}</p>
          </div>
        )}

        <div className="mt-10 flex justify-center">
          <a href={href("/rfq/")} className={btn.primary}>
            <Icon name="fa-file-invoice" />
            {t(catalog.inquiry)}
          </a>
        </div>
      </div>
    </section>
  );
}
