import { useEffect, useRef, useState } from "react";
import { CONSULT, guide, sizeGuide } from "../../data/home";
import { useLang } from "../../i18n";
import { Mixed } from "../Mixed";
import { SectionHead, btn, container, tabKeys } from "./Section";
import { SizeGround } from "./SizeGround";

const photo = (name: string) => `/images/catalogue/${name}.webp`;
/** The consultation form's product option (index) for each brand */
const formProduct: Record<string, number> = { fortinet: 0, sophos: 0, synology: 1, qnap: 1, kaspersky: 2 };

/**
 * Which model for which organisation size, per brand. Text and models: the client's catalogue.
 * The sizes stand on ground that rises with them; the chosen size stays when the brand changes.
 */
export default function SizeGuideSection() {
  const { t, href, dir, lang } = useLang();
  const [tab, setTab] = useState(0);
  const [size, setSize] = useState("mid");
  const b = sizeGuide[tab];
  // Not every brand has every size: the middle one stands in
  const has = b.tiers.some((x) => x.size === size);
  const pick = b.tiers.findIndex((x) => x.size === (has ? size : "mid"));
  const tier = b.tiers[pick];
  const section = useRef<HTMLElement>(null);

  // Fetch every brand's photos as the section comes near, so switching brand never shows gaps
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        for (const x of sizeGuide) for (const y of x.tiers) new Image().src = photo(y.image);
      },
      { rootMargin: "1200px" },
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} aria-labelledby="guide-title" className="overflow-x-clip bg-storm-90 pt-20 sm:pt-28">
      <div className={container}>
        <SectionHead id="guide-title" title={guide.title} text={guide.text} />
        <div role="tablist" aria-labelledby="guide-title" className="mt-8 flex flex-wrap gap-x-7 gap-y-1 sm:gap-x-10">
          {sizeGuide.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`guide-tab-${x.id}`}
              aria-selected={i === tab}
              aria-controls="guide-panel"
              tabIndex={i === tab ? 0 : -1}
              onClick={() => setTab(i)}
              onKeyDown={(e) => tabKeys(e, sizeGuide.length, tab, setTab, dir)}
              className="latin brand-tab"
            >
              {x.name}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id="guide-panel" aria-labelledby={`guide-tab-${b.id}`}>
        <h3 className={`${container} pt-4 text-lg font-bold leading-9 text-storm-30`}>{t(b.tagline)}</h3>
        <SizeGround count={b.tiers.length} chosen={pick}>
          <ol className="size-stops" style={{ gridTemplateColumns: `repeat(${b.tiers.length}, minmax(0, 1fr))` }}>
            {b.tiers.map((x, i) => (
              <li key={b.id + x.size}>
                <button type="button" aria-pressed={i === pick} aria-controls="guide-detail" onClick={() => setSize(x.size)} className="size-stop">
                  <img src={photo(x.image)} alt="" draggable={false} />
                  <span className="size-name"><span>{t(x.title)}</span></span>
                </button>
              </li>
            ))}
          </ol>
        </SizeGround>

        <div className="on-dark relative -mt-px bg-storm-10 pb-10 pt-6 text-white sm:pb-14 sm:pt-10">
          <div className={container}>
            <div id="guide-detail" aria-live="polite" className="grid gap-x-16 gap-y-6 lg:min-h-36 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <p className="mb-2 text-2xl font-extrabold leading-10 text-okr-50 sm:hidden">{t(tier.title)}</p>
                <p className="text-lg leading-9 sm:text-xl sm:leading-10"><Mixed>{t(tier.text)}</Mixed></p>
              </div>
              {tier.models.length > 0 && (
                <ul className="flex flex-wrap content-start gap-2.5" aria-label={lang === "fa" ? "مدل‌ها" : "Models"}>
                  {tier.models.map((m) => (
                    <li key={m.name}>
                      <a href={href(m.href)} dir="ltr" className="latin inline-flex min-h-12 items-center rounded-full bg-white/10 px-5 text-lg font-bold text-white transition-colors hover:bg-okr-50 hover:text-storm-10">
                        {m.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>

        <div className={`${container} grid items-center gap-x-16 gap-y-6 py-10 sm:py-14 lg:grid-cols-[1fr_auto]`}>
          <p className="max-w-4xl leading-8 text-storm-30"><Mixed>{t(b.guide)}</Mixed></p>
          <a href={href(CONSULT)} data-consult data-note={`${b.name}${lang === "fa" ? "، " : ", "}${t(tier.title)}`} data-product={formProduct[b.id]} className={`${btn.primary} justify-self-start`}>
            {t(guide.cta)}
          </a>
        </div>
      </div>
    </section>
  );
}
