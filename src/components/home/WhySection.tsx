import { company, why } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon } from "../Icon";
import { Mixed } from "../Mixed";
import { SectionHead, btn, container, sectionY } from "./Section";

/** Home Page sheet §7: «چرا مانتکو؟». Evidence only: the company's certificates. */
export default function WhySection() {
  const { t, href } = useLang();
  return (
    <section aria-labelledby="why-title" className={`bg-white ${sectionY}`}>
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
      </div>
    </section>
  );
}
