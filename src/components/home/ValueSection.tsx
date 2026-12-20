import { timeline, values } from "../../data/home";
import { useLang } from "../../i18n";
import { Icon } from "../Icon";
import { SampleTag, SectionHead, container } from "./Section";

/** Home Page sheet §2: Value Proposition. 4 value cards and the timeline («تایم لاین ؟»).
 *  The other open option («نقشه تعاملی توزیع ؟») is now the hero's first slide. */
export default function ValueSection() {
  const { t } = useLang();

  return (
    <section aria-labelledby="values-title" className="bg-white py-16 sm:py-20">
      <div className={container}>
        <SectionHead id="values-title" eyebrow={values.eyebrow} title={values.title} />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((v) => (
            <li key={v.title.en} className="group rounded-2xl border border-storm-90 bg-white p-6 transition-shadow hover:shadow-[var(--shadow-card)]">
              <span className="grid size-12 place-items-center rounded-xl bg-okr-90 text-lg text-storm-20 transition-colors group-hover:bg-okr-50">
                <Icon name={v.icon} />
              </span>
              <h3 className="mt-5 text-lg font-bold text-storm-10">{t(v.title)}</h3>
              <p className="mt-2 text-[0.92rem] leading-7 text-storm-40">{t(v.text)}</p>
            </li>
          ))}
        </ul>

        {/* Timeline. The sheet's other open option, the interactive distribution map, moved to the
            hero slider at the client's request (it is the value proposition). */}
        <div className="mt-12 rounded-3xl border border-storm-90 bg-okr-99 p-5 sm:p-7">
          <Timeline />
        </div>
      </div>
    </section>
  );
}

/* ---------- Company timeline (sample years) ---------- */
function Timeline() {
  const { t, lang } = useLang();
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-lg font-extrabold text-storm-10">{t(values.timelineTitle)}</h3>
        <SampleTag />
      </div>
      <ol className="relative mt-6 grid gap-6 md:grid-cols-5 md:gap-4">
        <span aria-hidden="true" className="absolute inset-y-0 start-[9px] w-0.5 bg-storm-90 md:inset-x-0 md:top-[9px] md:bottom-auto md:h-0.5 md:w-auto" />
        {timeline.map((m, i) => (
          <li key={m.year.en} className="relative ps-9 md:ps-0 md:pt-9">
            <span
              aria-hidden="true"
              className={`absolute start-0 top-0 grid size-5 place-items-center rounded-full ring-4 ring-okr-99 ${
                i === timeline.length - 1 ? "bg-okr-50" : "bg-storm-20"
              }`}
            />
            <p className="text-xl font-extrabold text-storm-10">{t(m.year)}</p>
            <p className="mt-1 font-bold text-storm-20">{t(m.title)}</p>
            <p className="mt-1 text-sm leading-7 text-storm-40">{t(m.text)}</p>
          </li>
        ))}
      </ol>
      <p className="mt-6 text-xs text-storm-40">
        {lang === "fa" ? "سال‌ها و رویدادها نمونه است و با تاریخچه واقعی شرکت جایگزین می‌شود." : "Years and events are samples, to be replaced with the real company history."}
      </p>
    </div>
  );
}
