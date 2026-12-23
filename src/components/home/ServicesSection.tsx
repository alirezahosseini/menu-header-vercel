import { useEffect, useRef, useState } from "react";
import { CONSULT, services } from "../../data/home";
import { menu, type NavGroup } from "../../data/menu";
import { useLang } from "../../i18n";
import { DirIcon } from "../Icon";
import { NetworkBuild } from "./NetworkBuild";
import { btn, container, digits, sectionY } from "./Section";

/* Steps come straight from the menu's Services column (header sheet column G) */
const groups: NavGroup[] = (() => {
  const m = menu.find((x) => x.id === "services");
  return m && m.type === "mega" ? m.groups : [];
})();

/**
 * Home Page sheet §5: the six service groups, in the order a project goes through them. Beside
 * them a network is built stage by stage; the step at the reading line sets the stage.
 */
export default function ServicesSection() {
  const { t, href, lang } = useLang();
  const [stage, setStage] = useState(0);
  const [seen, setSeen] = useState(false); // the picture is on screen: its first animation may start
  const list = useRef<HTMLOListElement>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = [...list.current!.children];
    const wide = window.matchMedia("(min-width: 64rem)");
    let io: IntersectionObserver;
    const watch = () => {
      io?.disconnect();
      // The reading line: mid-screen, or lower on phones, where the picture takes the top
      io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setStage(steps.indexOf(e.target))), {
        rootMargin: wide.matches ? "-52% 0px -47% 0px" : "-66% 0px -33% 0px",
      });
      steps.forEach((s) => io.observe(s));
    };
    watch();
    wide.addEventListener("change", watch);
    return () => { io.disconnect(); wide.removeEventListener("change", watch); };
  }, []);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.4 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="services-title" className={`on-dark overflow-x-clip bg-storm-10 text-white ${sectionY}`}>
      <div className={container}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <div className="max-w-3xl">
            <h2 id="services-title" className="display">{t(services.title)}</h2>
            <p className="mt-4 text-lg leading-9 text-storm-90/85">{t(services.text)}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a href={href(CONSULT)} data-consult className={btn.primary}>{t(services.consult)}</a>
            <a href={href("/services/")} className="inline-flex h-12 items-center rounded-full border border-white/25 px-6 font-semibold text-white hover:border-white/60">
              {t(services.all)}
            </a>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-20 sm:mt-14 lg:grid-cols-[1fr_1.05fr]">
          <div ref={box} className="net-box">
            <NetworkBuild stage={stage} playing={seen} />
          </div>
          <ol ref={list}>
            {groups.map((g, i) => (
              <li key={g.title.en} data-on={i === stage || undefined} className="step">
                <span aria-hidden="true" className="step-number">{digits(i + 1, lang)}</span>
                <div>
                  <h3 className="text-2xl font-extrabold leading-10 sm:text-[1.75rem] sm:leading-[2.9rem]">
                    <a href={href(g.href ?? "/services/")} className="group hover:text-okr-50">
                      {t(g.title)}
                      <DirIcon className="ms-3 align-middle text-base text-okr-50 transition-transform group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                    </a>
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                    {g.items.map((it) => (
                      <li key={it.href}>
                        <a href={href(it.href)} className="inline-block py-1 leading-7 text-storm-90/80 underline-offset-8 transition-colors hover:text-white hover:underline">{t(it.label)}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
