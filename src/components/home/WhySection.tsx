import { useEffect, useRef, useState, type CSSProperties } from "react";
import { company, why } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon } from "../Icon";
import { Mixed } from "../Mixed";
import { SectionHead, btn, container, sectionY } from "./Section";

/** Where each paper lies: x and y from the desk's centre, width (all in cqi) and tilt */
const desk: Record<string, { x: number; y: number; w: number; r: number }> = {
  "cert-nezam": { x: 27, y: -26, w: 36, r: 4 },
  "cert-informatics": { x: -3, y: -22, w: 24, r: -5 },
  "cert-afta-products": { x: -29, y: -27, w: 36, r: -3 },
  "cert-afta-hardening": { x: -27, y: 22, w: 36, r: 5 },
  "cert-iso-20000": { x: 6, y: 22, w: 24, r: 4 },
  "cert-iso-27001": { x: 32, y: 20, w: 24, r: -4 },
};
const vars = (v: Record<string, string | number>) => v as CSSProperties;

/**
 * Home Page sheet §7: «چرا مانتکو؟». Evidence only: the company's six certificates as papers on a
 * desk. They spread out of a pile when the section arrives; choosing a name lifts its paper and a
 * pool of yellow flows to it. Every name is always on screen, so nothing depends on the motion.
 */
export default function WhySection() {
  const { t, href, dir } = useLang();
  const [on, setOn] = useState(0);
  const [spread, setSpread] = useState(false);
  const [settled, setSettled] = useState(false); // the one-by-one delay is only for the first spread
  const box = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      setSpread(true);
      timer = window.setTimeout(() => setSettled(true), 1300);
    }, { threshold: 0.35 });
    io.observe(box.current!);
    return () => { io.disconnect(); window.clearTimeout(timer); };
  }, []);

  // Touch screens have no hover: there the desk stays in view and follows the name being read
  useEffect(() => {
    if (!window.matchMedia("(hover: none) and (max-width: 63.99rem) and (min-height: 40rem)").matches) return;
    const rows = [...list.current!.children];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setOn(rows.indexOf(e.target))), { rootMargin: "-68% 0px -31% 0px" });
    rows.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  const spot = (image: string, chosen: boolean) => {
    const p = desk[image];
    // the chosen paper grows, so it also moves inwards to stay on the desk
    return chosen ? { x: p.x * 0.55, y: p.y * 0.5 } : p;
  };
  const pool = spread ? spot(company.certificates[on].image, true) : { x: 0, y: 0 };

  return (
    <section aria-labelledby="why-title" className={`overflow-x-clip bg-white ${sectionY}`}>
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
        <div className="mt-12 grid grid-cols-1 items-center gap-x-16 gap-y-8 sm:mt-16 lg:grid-cols-2">
          <div ref={box} aria-hidden="true" className="desk-box mx-auto w-full lg:order-last">
            <svg width="0" height="0" className="absolute">
              <filter id="desk-goo" colorInterpolationFilters="sRGB">
                <feGaussianBlur stdDeviation="14" />
                <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -11" />
              </filter>
            </svg>
            <div className="desk">
              <div className="desk-pool" style={vars({ "--x": pool.x, "--y": pool.y })}><i /><i /></div>
              {company.certificates.map((c, i) => {
                const chosen = spread && i === on;
                const p = spread ? spot(c.image, chosen) : { x: 0, y: 0 };
                return (
                  <div
                    key={c.image}
                    data-on={chosen || undefined}
                    onClick={() => setOn(i)}
                    className="paper"
                    style={vars({ "--x": p.x, "--y": p.y, "--w": desk[c.image].w, "--r": chosen ? "0deg" : `${desk[c.image].r}deg`, "--d": settled ? "0s" : `${i * 0.07}s` })}
                  >
                    <img src={`/images/catalogue/${c.image}.webp`} alt="" decoding="async" draggable={false} />
                  </div>
                );
              })}
            </div>
          </div>

          <ul ref={list} className="divide-y divide-storm-90" style={vars({ "--dir": dir === "rtl" ? -1 : 1 })}>
            {company.certificates.map((c, i) => (
              <li key={c.image}>
                <button
                  type="button"
                  aria-pressed={i === on}
                  onClick={() => setOn(i)}
                  onFocus={() => setOn(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setOn(i)}
                  className="cert"
                >
                  <span className="cert-dot" />
                  <span className="cert-text">
                    <span className="block text-xl font-extrabold leading-8 text-storm-10 sm:text-[1.4rem] sm:leading-9"><Mixed>{t(c.title)}</Mixed></span>
                    <span className="mt-0.5 block text-[0.95rem] leading-7 text-storm-40"><Mixed>{t(c.detail)}</Mixed></span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
