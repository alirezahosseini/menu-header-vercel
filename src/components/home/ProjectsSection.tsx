import { useState } from "react";
import { CONSULT, projects } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { SampleTag, SectionHead, btn, chip, container, digits } from "./Section";

/** Home Page sheet §6: projects with the sheet's «فیلتر > صنعت». Cards are samples. */
export default function ProjectsSection() {
  const { t, href, lang } = useLang();
  const [industry, setIndustry] = useState("all");
  const shown = projects.items.filter((p) => industry === "all" || p.industry === industry);
  const ind = (id: string) => projects.industries.find((x) => x.id === id)!;

  return (
    <section aria-labelledby="projects-title" className="bg-storm-90/60 py-16 sm:py-20">
      <div className={container}>
        <SectionHead
          id="projects-title"
          title={projects.title}
          actions={
            <a href={href(CONSULT)} data-consult className={btn.dark}>
              {t(projects.cta)}
              <DirIcon className="text-sm text-okr-50" />
            </a>
          }
        />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <p id="industry-filter" className="flex items-center gap-2 text-sm font-bold text-storm-30">
            <Icon name="fa-filter" className="text-storm-50" />
            {t(projects.filter)}
            <DirIcon kind="chevron" className="text-[0.6rem] text-storm-50" />
            {t(projects.industry)}
          </p>
          <div role="group" aria-labelledby="industry-filter" className="-mx-4 flex w-full gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:w-auto sm:px-0">
            <button type="button" aria-pressed={industry === "all"} onClick={() => setIndustry("all")} className={chip(industry === "all")}>
              {t(projects.all)}
            </button>
            {projects.industries.map((x) => (
              <button key={x.id} type="button" aria-pressed={industry === x.id} onClick={() => setIndustry(x.id)} className={chip(industry === x.id)}>
                <Icon name={x.icon} className="text-xs opacity-70" />
                {t(x.label)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm text-storm-40">
          <p role="status">{lang === "fa" ? `${digits(shown.length, lang)} پروژه` : `${shown.length} projects`}</p>
          <p>{t(projects.note)}</p>
        </div>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <li key={p.id}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-storm-40 border border-storm-90 bg-white transition-shadow hover:shadow-[var(--shadow-card)]">
                {/* Abstract cover: no photos until real project images exist */}
                <div aria-hidden="true" className="on-dark relative grid h-40 place-items-center overflow-hidden bg-storm-20">
                  <div className="bg-tech-grid absolute inset-0 opacity-70" />
                  <div className="absolute -bottom-16 -end-10 size-48 rounded-full bg-okr-50/15 blur-2xl" />
                  <span className="relative grid size-16 place-items-center rounded-2xl border border-white/15 bg-white/[0.06] text-2xl text-okr-50 transition-transform duration-500 group-hover:scale-110">
                    <Icon name={p.icon} />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex items-center gap-2 text-xs font-bold text-storm-40">
                      <Icon name={ind(p.industry).icon} />
                      {t(ind(p.industry).label)}
                    </p>
                    <SampleTag />
                  </div>
                  <h3 className="mt-3 text-lg font-bold leading-8 text-storm-10">
                    <a href={href(`/case-studies/${p.id}/`)} className="after:absolute after:inset-0">
                      {t(p.title)}
                    </a>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-7 text-storm-40">{t(p.text)}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {p.tags.map((tag) => (
                      <li key={tag.en} className="rounded-full bg-storm-90 px-2.5 py-1 text-xs font-semibold text-storm-30">
                        {t(tag)}
                      </li>
                    ))}
                  </ul>
                  <span aria-hidden="true" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-storm-30 group-hover:text-storm-40">
                    {t(projects.more)}
                    <DirIcon className="text-xs" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
