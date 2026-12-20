import { CONSULT, services } from "../../data/home";
import { menu, type NavGroup } from "../../data/menu";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { SectionHead, btn, container, digits } from "./Section";

/* Cards come straight from the menu's Services column (header sheet column G) */
const groups: NavGroup[] = (() => {
  const m = menu.find((x) => x.id === "services");
  return m && m.type === "mega" ? m.groups : [];
})();

/** Home Page sheet §5: «خدمات تخصصی مانتکو» with the six service groups. */
export default function ServicesSection() {
  const { t, href, lang } = useLang();
  return (
    <section aria-labelledby="services-title" className="on-dark relative isolate overflow-hidden bg-storm-10 py-16 text-white sm:py-20">
      <div aria-hidden="true" className="bg-tech-grid absolute inset-0 -z-10 opacity-60 [mask-image:radial-gradient(70%_60%_at_20%_0%,black,transparent)]" />
      <div className={container}>
        <SectionHead
          id="services-title"
          dark
          title={services.title}
          text={services.text}
          actions={
            <>
              <a href={href(CONSULT)} data-consult className={btn.primary}>
                {t(services.consult)}
              </a>
              <a href={href("/services/")} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 font-semibold text-white hover:border-white/50 hover:bg-white/5">
                {t(services.all)}
                <DirIcon className="text-sm" />
              </a>
            </>
          }
        />

        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, i) => (
            <li key={g.title.en}>
              <a
                href={href(g.href ?? "/services/")}
                className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-colors hover:border-okr-50/60 hover:bg-white/[0.07]"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-12 place-items-center rounded-xl bg-okr-50 text-lg text-storm-10">
                    <Icon name={g.icon} />
                  </span>
                  <span aria-hidden="true" className="text-3xl font-extrabold text-white/15">
                    {digits(String(i + 1).padStart(2, "0"), lang)}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{t(g.title)}</h3>
                <ul className="mt-3 grid gap-1.5 text-[0.9rem] text-storm-90/80">
                  {g.items.slice(0, 4).map((it) => (
                    <li key={it.label.en} className="flex items-center gap-2">
                      <span aria-hidden="true" className="size-1 rounded-full bg-okr-50" />
                      {t(it.label)}
                    </li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-okr-50">
                  {lang === "fa" ? "جزئیات خدمت" : "Service details"}
                  <DirIcon className="text-xs transition-transform group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
