import { useEffect, useRef, useState } from "react";
import { CONSULT, projects } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { SectionHead, btn, container, sectionY } from "./Section";

/**
 * Home Page sheet §6 (projects, by industry). The client has not sent any case studies, so instead
 * of invented projects the visitor describes their own: an industry and a need become one sentence,
 * and the consultation form opens with it filled in. Two native radio groups, so arrow keys work.
 */
export default function ProjectsSection() {
  const { t, href, lang, dir } = useLang();
  const [industry, setIndustry] = useState(0);
  const [need, setNeed] = useState(0);
  const [over, setOver] = useState<number | null>(null);
  const list = useRef<HTMLDivElement>(null);
  const drawnFor = useRef(""); // layout the ink was last placed in

  // Where the ink sits: measured, so it follows any grid (4 or 2 columns, RTL or LTR)
  useEffect(() => {
    const el = list.current!;
    const place = () => {
      const box = el.getBoundingClientRect();
      // A new layout puts the ink in place at once; only a choice makes it flow
      const size = `${dir} ${box.width} ${box.height}`;
      el.toggleAttribute("data-still", size !== drawnFor.current);
      drawnFor.current = size;
      const rings = [...el.querySelectorAll(".industry-ring")].map((r) => r.getBoundingClientRect());
      const set = (r: DOMRect, x: string, y: string) => {
        el.style.setProperty(x, `${r.left - box.left + r.width / 2}px`);
        el.style.setProperty(y, `${r.top - box.top + r.height / 2}px`);
      };
      el.style.setProperty("--ring", `${rings[0].width}px`);
      set(rings[industry], "--x", "--y");
      set(rings[over ?? industry], "--hx", "--hy");
    };
    place();
    const ro = new ResizeObserver(() => {
      const box = el.getBoundingClientRect();
      if (`${dir} ${box.width} ${box.height}` !== drawnFor.current) place();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [industry, over, dir]);

  const word = (s: string) => (lang === "en" ? s.toLowerCase() : s);
  const words: Record<string, string> = { "{industry}": word(t(projects.industries[industry].label)), "{need}": word(t(projects.needs[need].label)) };
  const parts = t(projects.sentence).split(/(\{\w+\})/);
  const chosen = projects.needs[need];

  return (
    <section aria-labelledby="projects-title" className={`overflow-x-clip bg-okr-50 ${sectionY}`}>
      <div className={container}>
        <SectionHead id="projects-title" title={projects.title} text={projects.text} onYellow />

        <svg width="0" height="0" aria-hidden="true" className="absolute">
          <filter id="ink-goo" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feGaussianBlur stdDeviation="12" />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
          </filter>
        </svg>
        <div ref={list} role="radiogroup" aria-labelledby="projects-title" className="industries mt-12 sm:mt-16" onPointerLeave={() => setOver(null)}>
          <span aria-hidden="true" className="industry-ink"><i /><i /><i /><i /></span>
          {projects.industries.map((x, i) => (
            <label key={x.id} className="industry" onPointerEnter={(e) => e.pointerType === "mouse" && setOver(i)}>
              <input type="radio" name="industry" checked={i === industry} onChange={() => setIndustry(i)} className="sr-only" />
              <span className="industry-ring"><Icon name={x.icon} /></span>
              <span className="text-lg font-extrabold leading-8 sm:text-xl">{t(x.label)}</span>
            </label>
          ))}
        </div>

        <div className="mt-14 grid gap-x-16 gap-y-12 border-t border-storm-10/20 pt-12 sm:mt-20 lg:grid-cols-[1fr_1.35fr]">
          <fieldset className="min-w-0">
            <legend className="text-xl font-extrabold text-storm-10">{t(projects.needsTitle)}</legend>
            <div className="mt-5 flex flex-wrap gap-3">
              {projects.needs.map((x, i) => (
                <label key={x.id} className="need">
                  <input type="radio" name="need" checked={i === need} onChange={() => setNeed(i)} className="sr-only" />
                  {t(x.label)}
                </label>
              ))}
            </div>
          </fieldset>
          <div>
            <p aria-live="polite" className="brief">
              {parts.map((p, i) => (words[p] ? <span key={i} className="brief-word">{words[p]}</span> : p))}
            </p>
            <a
              href={href(CONSULT)}
              data-consult
              data-note={parts.map((p) => words[p] ?? p).join("")}
              data-product={chosen.product}
              data-challenge={chosen.challenge}
              className={`${btn.dark} mt-8`}
            >
              {t(projects.cta)}
              <DirIcon className="text-sm" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
