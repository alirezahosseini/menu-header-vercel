import { useState } from "react";
import { catalog, mixedProducts } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { Mixed } from "../Mixed";
import { Rail, RailButtons, RailProgress, useRail } from "../Rail";
import { ScoopCard } from "../ScoopCard";
import { SectionHead, btn, container, sectionY } from "./Section";

/** «محصولات و تکنولوژی‌های مانتکو»: one scrolling row, a random mix from every category. */
export default function ProductsSection() {
  const { t, href, dir } = useLang();
  const [items] = useState(mixedProducts); // shuffled once per visit
  const rail = useRail();
  const corner = dir === "rtl" ? "bottom-left" : "bottom-right";

  return (
    <section aria-labelledby="products-title" className={`overflow-x-clip bg-white ${sectionY}`}>
      <div className={container}>
        <SectionHead
          id="products-title"
          title={catalog.title}
          text={catalog.text}
          actions={
            <a href={href("/products/")} className={btn.primary}>
              {t(catalog.seeAll)}
              <DirIcon className="text-sm" />
            </a>
          }
        />
      </div>

      <Rail rail={rail} id="products-rail" labelledBy="products-title" className="mt-10 sm:mt-14">
        {items.map((p) => (
          <li key={p.id} className="w-[min(78vw,19.5rem)]">
            <ScoopCard corner={corner} badge={<DirIcon />} className="product-card group">
              <a href={href(p.href)} className="flex h-full flex-col p-5 sm:p-6">
                <span className="relative grid h-44 place-items-center">
                  {p.image ? (
                    <img
                      src={`/images/catalogue/${p.image}.webp`}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="max-h-36 max-w-[88%] object-contain mix-blend-multiply"
                    />
                  ) : (
                    <Icon name="fa-envelope-circle-check" className="text-5xl text-storm-50" />
                  )}
                  {p.sample && <span className="absolute start-0 top-0 text-xs font-semibold text-storm-40">{t(catalog.sampleImage)}</span>}
                </span>
                <span className="mt-6 text-sm font-semibold text-storm-40">{t(p.category)}</span>
                <h3 className="latin mt-1 text-start text-xl font-extrabold leading-8 text-storm-10">{p.model}</h3>
                <span className="mt-2 line-clamp-4 min-h-21 pe-16 text-[0.92rem] leading-7 text-storm-30"><Mixed>{t(p.text)}</Mixed></span>
              </a>
            </ScoopCard>
          </li>
        ))}
        <li className="w-[min(78vw,19.5rem)]">
          <div className="on-dark flex h-full flex-col justify-between rounded-3xl bg-storm-20 p-6 text-white">
            <p className="text-xl font-extrabold leading-9">{t(catalog.notFound)}</p>
            <a href={href("/rfq/")} className={`${btn.primary} self-start`}>
              {t(catalog.inquiry)}
            </a>
          </div>
        </li>
      </Rail>

      <div className={`${container} mt-8 flex items-center gap-6`}>
        <RailButtons rail={rail} controls="products-rail" />
        <RailProgress rail={rail} />
      </div>
    </section>
  );
}
