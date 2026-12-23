import { company, why } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon } from "../Icon";
import { Mixed } from "../Mixed";
import { Rail, RailButtons, RailProgress, useRail } from "../Rail";
import { SectionHead, btn, container, sectionY } from "./Section";

/** Home Page sheet §7: «چرا مانتکو؟». Evidence only: certificates and the company's history. */
export default function WhySection() {
  const { t, href } = useLang();
  const rail = useRail();
  return (
    <section aria-labelledby="why-title" className={`overflow-x-clip bg-white ${sectionY}`}>
      <div className={container}>
        <SectionHead
          id="why-title"
          title={why.title}
          text={why.text}
          actions={
            <a href={href("/about-us/")} className={btn.secondary}>
              {t(why.cta)}
              <DirIcon className="text-sm" />
            </a>
          }
        />
        <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {company.certificates.map((c) => (
            <li key={c.image} className="flex items-center gap-5">
              <span className="grid h-28 w-32 shrink-0 place-items-center rounded-2xl bg-storm-90 p-3">
                <img src={`/images/catalogue/${c.image}.webp`} alt="" loading="lazy" decoding="async" className="max-h-22 max-w-26 object-contain" />
              </span>
              <span>
                <span className="block font-bold leading-7 text-storm-10"><Mixed>{t(c.title)}</Mixed></span>
                {c.issuer && <span className="latin mt-1 block text-sm text-storm-40">{c.issuer}</span>}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-20 flex items-end justify-between gap-6 sm:mt-24">
          <h3 id="history-title" className="text-2xl font-extrabold leading-10 text-storm-10">{t(why.historyTitle)}</h3>
          <RailButtons rail={rail} controls="history-rail" />
        </div>
      </div>

      <Rail rail={rail} id="history-rail" labelledBy="history-title" className="mt-6">
        {company.timeline.map((m) => (
          <li key={m.year.en} className="w-[min(70vw,16.5rem)]">
            <div className="h-full border-t-2 border-storm-20 pe-4 pt-5">
              <p className="text-4xl font-extrabold leading-tight text-storm-10">{t(m.year)}</p>
              <p className="mt-3 font-bold leading-7 text-storm-10">{t(m.title)}</p>
              <p className="mt-1 text-[0.92rem] leading-7 text-storm-30">{t(m.text)}</p>
            </div>
          </li>
        ))}
      </Rail>
      <div className={`${container} mt-6 flex`}>
        <RailProgress rail={rail} />
      </div>
    </section>
  );
}
