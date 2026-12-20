import { useEffect, useRef, useState } from "react";
import { why } from "../../data/home";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { SampleTag, SectionHead, btn, container, digits } from "./Section";

/** Counts up once when scrolled into view; static with prefers-reduced-motion. */
function Counter({ value, suffix }: { value: number; suffix: string }) {
  const { lang } = useLang();
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / 1400);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {digits(n, lang)}
      {suffix}
    </span>
  );
}

/** Home Page sheet §7: «چرا مانتکو ؟» reasons, a stats row (sample numbers) and brands. */
export default function WhySection() {
  const { t, href, lang } = useLang();
  return (
    <section aria-labelledby="why-title" className="bg-white py-16 sm:py-20">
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

        <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {why.reasons.map((r) => (
            <li key={r.title.en} className="border-s-2 border-okr-50 ps-5">
              <Icon name={r.icon} className="text-xl text-storm-40" />
              <h3 className="mt-3 font-bold text-storm-10">{t(r.title)}</h3>
              <p className="mt-1.5 text-[0.92rem] leading-7 text-storm-40">{t(r.text)}</p>
            </li>
          ))}
        </ul>

        <div className="on-dark relative mt-12 overflow-hidden rounded-3xl bg-storm-20 px-6 py-8 text-white sm:px-10">
          <div aria-hidden="true" className="absolute -top-24 end-0 size-72 rounded-full bg-okr-50/10 blur-3xl" />
          <div className="relative flex items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-storm-90/80">{t(why.statsLabel)}</h3>
            <SampleTag dark />
          </div>
          <dl className="relative mt-6 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {why.stats.map((s) => (
              <div key={s.label.en} className="flex flex-col-reverse border-s border-white/10 ps-5">
                <dt className="mt-2 text-storm-90/80">{t(s.label)}</dt>
                <dd className="text-4xl font-extrabold text-okr-50 sm:text-5xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10">
          <p className="text-center text-sm font-bold text-storm-40">{lang === "fa" ? "برندهای همکار" : "Partner brands"}</p>
          <ul className="mt-5 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {why.brands.map((b) => (
              <li key={b} className="latin text-xl font-extrabold tracking-tight text-storm-50 transition-colors hover:text-storm-20">
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
