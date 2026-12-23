import { values } from "../../data/home";
import { useLang } from "../../i18n";
import { Mixed } from "../Mixed";
import { container, sectionY } from "./Section";

/** Home Page sheet §2: value proposition. The company's own mission as the statement, then the
 *  four things it does (catalogue capabilities). The distribution map is the hero's first slide. */
export default function ValueSection() {
  const { t, href } = useLang();
  return (
    <section aria-labelledby="values-title" className={`bg-white ${sectionY}`}>
      <div className={container}>
        <div className="grid items-end gap-x-16 gap-y-5 lg:grid-cols-[1.6fr_1fr]">
          <h2 id="values-title" className="display text-storm-10">{t(values.title)}</h2>
          <p className="max-w-xl text-lg leading-9 text-storm-30">{t(values.text)}</p>
        </div>
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {values.items.map((v) => (
            <li key={v.title.en}>
              <a href={href(v.href)} className="group block h-full border-t-4 border-storm-90 pt-6 transition-colors hover:border-okr-50">
                <h3 className="text-lg font-extrabold leading-8 text-storm-10">{t(v.title)}</h3>
                <p className="mt-3 leading-8 text-storm-30">
                  <Mixed>{t(v.text)}</Mixed>
                </p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
