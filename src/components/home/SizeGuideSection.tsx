import { useEffect, useRef, useState } from "react";
import { CONSULT, guide, sizeGuide } from "../../data/home";
import { useMedia } from "../../hooks/useMedia";
import { useLang } from "../../i18n";
import { Icon } from "../Icon";
import { Mixed } from "../Mixed";
import { SectionHead, btn, container } from "./Section";
import { SizeBuilding } from "./SizeBuilding";

type Brand = (typeof sizeGuide)[number];

const photo = (name: string) => `/images/catalogue/${name}.webp`;
const brand = (id: string) => sizeGuide.find((b) => b.id === id)!;

/** The catalogue sizes each brand differently: the tiers that answer one size */
const tiersFor = (b: Brand, level: number) => {
  const wanted = guide.sizes[level].tiers;
  return b.tiers.filter((x) => wanted.includes(x.size));
};

/**
 * Which model for which organisation size. Text and models: the client's catalogue.
 * Visitors know their size, not their brand: they choose the size and every brand answers.
 */
export default function SizeGuideSection() {
  const { t, href, lang } = useLang();
  const wide = useMedia("(min-width: 64rem)");
  const [level, setLevel] = useState(1);
  const [open, setOpen] = useState<string | null>(null); // narrow: all closed; wide: always one, Fortinet first
  const size = guide.sizes[level];
  const section = useRef<HTMLElement>(null);
  const comma = lang === "fa" ? "، " : ", ";

  // Fetch every photo as the section comes near, so changing size never shows gaps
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

  const consult = (b: Brand, product: number) => ({
    href: href(CONSULT),
    "data-consult": true,
    "data-note": `${b.name}${comma}${t(size.label)}`,
    "data-product": product,
  });

  const detail = (id: string, product: number) => {
    const b = brand(id);
    return (
      <div key={id} className="grid gap-x-16 gap-y-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="grid content-start gap-5">
          {tiersFor(b, level).map((x) => (
            <div key={x.size}>
              <h4 className="font-extrabold text-storm-10"><span className="latin">{b.name}</span>{comma}{t(x.title)}</h4>
              <p className="mt-1 leading-8 text-storm-20"><Mixed>{t(x.text)}</Mixed></p>
            </div>
          ))}
        </div>
        <div>
          <p className="text-[0.95rem] leading-8 text-storm-30"><Mixed>{t(b.guide)}</Mixed></p>
          <a {...consult(b, product)} className={`${btn.dark} mt-5`}>{t(guide.cta)}</a>
        </div>
      </div>
    );
  };

  const shown = open ?? "fortinet";

  return (
    <section ref={section} aria-labelledby="guide-title" className="overflow-x-clip bg-storm-90 pt-20 sm:pt-28">
      <div className={`${container} grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.15fr]`}>
        <div className="lg:pb-14">
          <SectionHead id="guide-title" title={guide.title} text={guide.text} />
          <fieldset className="mt-8 grid gap-1.5">
            <legend className="sr-only">{t(guide.sizeLabel)}</legend>
            {guide.sizes.map((s, i) => (
              <label key={s.id} className="size-option">
                <input type="radio" name="guide-size" checked={i === level} onChange={() => setLevel(i)} className="sr-only" />
                <span className="text-xl font-extrabold sm:text-2xl">{t(s.label)}</span>
                <span className="size-hint">{t(s.hint)}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <SizeBuilding level={level} onPick={setLevel} />
      </div>

      {/* Under the building: its infrastructure */}
      <div className="border-t-4 border-storm-10 bg-white pb-16 pt-10 sm:pb-20">
        <div className={container}>
          <div className="grid gap-y-10 lg:grid-cols-[2fr_2fr_1fr]">
            {guide.needs.map((need) => (
              <div key={need.product} className="guide-need">
                <h3 className="font-extrabold text-storm-10 lg:max-xl:min-h-12">{t(need.label)}</h3>
                <ul className={`mt-2 grid lg:mt-6 ${need.brands.length > 1 ? "lg:grid-cols-2" : ""}`}>
                  {need.brands.map((id) => {
                    const b = brand(id);
                    const tiers = tiersFor(b, level);
                    const image = tiers.find((x) => x.size === size.id)!.image;
                    const models = tiers.flatMap((x) => x.models);
                    const on = wide ? shown === id : open === id;
                    return (
                      <li key={id} className="guide-brand">
                        <button
                          type="button"
                          aria-expanded={on}
                          aria-controls={wide ? "guide-detail" : `guide-detail-${id}`}
                          onClick={() => setOpen(on && !wide ? null : id)}
                          className="brand-open"
                        >
                          <span className="brand-photo"><img key={image} src={photo(image)} alt="" /></span>
                          <span className="brand-name"><span className="latin">{b.name}</span><Icon name="fa-chevron-down" className="brand-arrow" /></span>
                        </button>
                        <div className="brand-models">
                          {models.length > 0 ? (
                            <ul aria-label={`${lang === "fa" ? "مدل‌های" : "Models:"} ${b.name}`} className="flex flex-wrap gap-2">
                              {models.map((m) => (
                                <li key={m.name}><a href={href(m.href)} dir="ltr" className="latin model">{m.name}</a></li>
                              ))}
                            </ul>
                          ) : (
                            <a {...consult(b, need.product)} className="model">{t(guide.cta)}</a>
                          )}
                        </div>
                        {!wide && on && <div id={`guide-detail-${id}`} className="pt-4">{detail(id, need.product)}</div>}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
          {wide && (
            <div id="guide-detail" aria-live="polite" className="mt-10 min-h-60 rounded-3xl bg-storm-90 p-10">
              {detail(shown, guide.needs.find((n) => n.brands.includes(shown))!.product)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
