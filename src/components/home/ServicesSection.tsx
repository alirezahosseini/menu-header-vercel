import { CONSULT, services } from "../../data/home";
import { menu, type NavGroup } from "../../data/menu";
import { useLang } from "../../i18n";
import { DirIcon } from "../Icon";
import { btn, container, digits, sectionY } from "./Section";

/* Rows come straight from the menu's Services column (header sheet column G) */
const groups: NavGroup[] = (() => {
  const m = menu.find((x) => x.id === "services");
  return m && m.type === "mega" ? m.groups : [];
})();

/** Home Page sheet §5: the six service groups, in the order a project goes through them. */
export default function ServicesSection() {
  const { t, href, lang } = useLang();
  return (
    <section aria-labelledby="services-title" className={`on-dark bg-storm-10 text-white ${sectionY}`}>
      <div className={`${container} grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.7fr]`}>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="services-title" className="display">{t(services.title)}</h2>
          <p className="mt-5 max-w-md leading-8 text-storm-90/85">{t(services.text)}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={href(CONSULT)} data-consult className={btn.primary}>
              {t(services.consult)}
            </a>
            <a href={href("/services/")} className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 font-semibold text-white hover:border-white/60">
              {t(services.all)}
            </a>
          </div>
        </div>

        <ol>
          {groups.map((g, i) => (
            <li key={g.title.en} className="border-t border-white/15 last:border-b">
              <a href={href(g.href ?? "/services/")} className="group grid grid-cols-[2.5rem_1fr_auto] gap-x-4 py-6 sm:grid-cols-[4rem_1fr_auto] sm:py-7">
                <span aria-hidden="true" className="text-2xl font-extrabold leading-9 text-okr-50">{digits(i + 1, lang)}</span>
                <span>
                  <h3 className="text-xl font-extrabold leading-9">{t(g.title)}</h3>
                  <span className="mt-1.5 block leading-8 text-storm-90/80">
                    {g.items.map((it) => t(it.label)).join(lang === "fa" ? "، " : ", ")}
                  </span>
                </span>
                <DirIcon className="mt-2.5 text-white/50 transition-colors group-hover:text-okr-50" />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
