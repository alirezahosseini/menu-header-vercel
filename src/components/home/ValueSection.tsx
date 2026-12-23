import { useState } from "react";
import { values } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon } from "../Icon";
import { Mixed } from "../Mixed";
import { CycleRing } from "./CycleRing";
import { container, sectionY } from "./Section";

/** Home Page sheet §2: value proposition. The company's own mission inside the life cycle it talks
 *  about, and around it the four things it does (catalogue capabilities). */
export default function ValueSection() {
  const { t, href } = useLang();
  const [active, setActive] = useState(0);
  return (
    <section aria-labelledby="values-title" className={`overflow-x-clip bg-white ${sectionY}`}>
      <div className={`${container} cycle`}>
        <CycleRing icons={values.items.map((v) => v.icon)} active={active} onPick={setActive}>
          <h2 id="values-title">{t(values.title)}</h2>
          <p className="mx-auto mt-4 hidden max-w-[16.5rem] leading-7 text-storm-30 sm:block">{t(values.text)}</p>
        </CycleRing>
        <p className="text-center text-lg leading-9 text-storm-30 sm:hidden">{t(values.text)}</p>
        <ul className="cycle-list">
          {values.items.map((v, i) => (
            <li key={v.title.en}>
              <a href={href(v.href)} data-on={i === active || undefined} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} className="cycle-item">
                <h3 className="text-xl font-extrabold leading-9 text-storm-10 sm:text-[1.4rem]">
                  <span className="cycle-title">{t(v.title)}</span>
                  <DirIcon className="ms-2.5 align-middle text-sm" />
                </h3>
                <p className="mt-2 leading-8 text-storm-30">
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
