import { useEffect, useRef, useState } from "react";
import { CONSULT, guide, sizeGuide } from "../../data/home";
import { useLang } from "../../i18n";
import { Mixed } from "../Mixed";
import { SectionHead, btn, chip, container, sectionY, tabKeys } from "./Section";

/* The plinths rise with the organisation size the tier is for */
const plinth = ["lg:h-6", "lg:h-14", "lg:h-22", "lg:h-30"];

const photo = (name: string) => `/images/catalogue/${name}.webp`;

/** Which model for which organisation size, per brand. Text and models: the client's catalogue. */
export default function SizeGuideSection() {
  const { t, href, dir, lang } = useLang();
  const [tab, setTab] = useState(0);
  const [chosen, setChosen] = useState(false); // motion only answers a choice, never the first view
  const select = (i: number) => { setTab(i); setChosen(true); };
  const b = sizeGuide[tab];
  const section = useRef<HTMLElement>(null);

  // Fetch every brand's photos as the section comes near, so switching brand never shows gaps
  useEffect(() => {
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        for (const x of sizeGuide) for (const tier of x.tiers) new Image().src = photo(tier.image);
      },
      { rootMargin: "1200px" },
    );
    io.observe(section.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={section} aria-labelledby="guide-title" className={`bg-storm-90 ${sectionY}`}>
      <div className={container}>
        <SectionHead id="guide-title" title={guide.title} text={guide.text} />

        <div role="tablist" aria-labelledby="guide-title" className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 py-1 lg:mx-0 lg:px-0">
          {sizeGuide.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              id={`guide-tab-${x.id}`}
              aria-selected={i === tab}
              aria-controls="guide-panel"
              tabIndex={i === tab ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => tabKeys(e, sizeGuide.length, tab, select, dir)}
              className={`latin ${chip(i === tab)}`}
            >
              {x.name}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="guide-panel" aria-labelledby={`guide-tab-${b.id}`} className="mt-8">
          <h3 className="text-xl font-extrabold text-storm-10">{t(b.tagline)}</h3>
          <ol key={b.id} className={`${chosen ? "guide-steps" : ""} mt-6 grid gap-x-6 gap-y-8 lg:mt-2 ${b.tiers.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {b.tiers.map((tier, i) => (
              <li key={tier.size + i} className="grid grid-cols-[7rem_1fr] gap-x-5 border-t border-storm-50/40 pt-6 lg:grid-cols-1 lg:grid-rows-[auto_1fr] lg:border-0 lg:pt-0">
                <div aria-hidden="true" className="flex flex-col lg:h-72 lg:justify-end">
                  <img src={photo(tier.image)} alt="" className="mx-auto max-h-24 w-auto max-w-full object-contain mix-blend-multiply lg:max-h-34 lg:max-w-[78%]" />
                  <span className={`mt-3 hidden rounded-t-2xl bg-white lg:block ${plinth[i]}`} />
                </div>
                <div className="lg:rounded-b-2xl lg:bg-white lg:px-6 lg:pb-7">
                  <h4 className="text-lg font-extrabold text-storm-10">{t(tier.title)}</h4>
                  <p className="mt-2 text-[0.92rem] leading-7 text-storm-30"><Mixed>{t(tier.text)}</Mixed></p>
                  {tier.models.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={lang === "fa" ? "مدل‌ها" : "Models"}>
                      {tier.models.map((m) => (
                        <li key={m.name}>
                          <a href={href(m.href)} className="latin inline-flex min-h-9 items-center rounded-lg border border-storm-50/60 bg-white px-2.5 text-sm font-semibold text-storm-20 transition-colors hover:border-storm-20 hover:bg-okr-50 hover:text-storm-10">
                            {m.name}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid items-center gap-6 lg:grid-cols-[1fr_auto]">
            <p className="max-w-4xl leading-8 text-storm-30"><Mixed>{t(b.guide)}</Mixed></p>
            <a href={href(CONSULT)} data-consult className={btn.dark}>
              {t(guide.cta)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
