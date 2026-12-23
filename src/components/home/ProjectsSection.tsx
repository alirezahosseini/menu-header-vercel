import { CONSULT, projects } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { SectionHead, container, sectionY } from "./Section";

/**
 * Home Page sheet §6 (projects, by industry). The client has not sent any case studies, so this
 * holds the slot with the sheet's industries and a way to talk about one. Put project cards here
 * when real ones arrive; do not fill it with invented projects.
 */
export default function ProjectsSection() {
  const { t, href } = useLang();
  return (
    <section aria-labelledby="projects-title" className={`bg-okr-50 ${sectionY}`}>
      <div className={container}>
        <SectionHead id="projects-title" title={projects.title} text={projects.text} onYellow />
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
          {projects.industries.map((x) => (
            <li key={x.id} className="border-t border-storm-10/25">
              <a href={href(CONSULT)} data-consult className="group flex items-center gap-5 py-6 text-storm-10">
                <Icon name={x.icon} className="w-8 text-center text-xl" />
                <span className="flex-1 text-xl font-extrabold leading-9 underline-offset-8 group-hover:underline sm:text-2xl">{t(x.label)}</span>
                <DirIcon />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
