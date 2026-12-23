import { useLayoutEffect, useRef, useState } from "react";
import { CONSULT, problems, type Challenge } from "../../data/home";
import { products } from "../../data/menu";
import { useMedia } from "../../hooks/useMedia";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { ProductImage } from "../ProductImage";
import { AnswerShape } from "./AnswerShape";
import { SectionHead, btn, container, sectionY, tabKeys } from "./Section";

/**
 * Home Page sheet §3: Problem-Based Solutions.
 * Domain tabs → problems in the visitor's own words → the matching solution (menu data) with its
 * products. The chosen problem and its answer are one shape: side by side on wide screens, the
 * answer right under the sentence on narrow ones.
 */
export default function ProblemSection() {
  const { t, dir } = useLang();
  const wide = useMedia("(min-width: 64rem)");
  const [tab, setTab] = useState(0);
  const [pick, setPick] = useState(0);
  const domain = problems.domains[tab];
  const ch: Challenge = domain.challenges[pick];

  const selectTab = (i: number) => {
    setTab(i);
    setPick(0);
  };

  // Narrow: the answer above closes as the new one opens; keep the tapped sentence where it was
  const tapped = useRef<{ el: HTMLElement; top: number } | null>(null);
  useLayoutEffect(() => {
    const at = tapped.current;
    tapped.current = null;
    if (at) window.scrollBy({ top: at.el.getBoundingClientRect().top - at.top, behavior: "instant" });
  }, [pick]);

  const answer = <Answer key={ch.text.en} challenge={ch} product={tab} />;

  return (
    <section aria-labelledby="problems-title" className={`bg-storm-90/60 ${sectionY}`}>
      <div className={container}>
        <SectionHead id="problems-title" title={problems.title} text={problems.text} />

        <div role="tablist" aria-labelledby="problems-title" className="mt-10 flex flex-wrap gap-2">
          {problems.domains.map((d, i) => {
            const on = i === tab;
            return (
              <button
                key={d.id}
                type="button"
                role="tab"
                id={`pb-tab-${d.id}`}
                aria-selected={on}
                aria-controls="pb-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => selectTab(i)}
                onKeyDown={(e) => tabKeys(e, problems.domains.length, tab, selectTab, dir)}
                className={`inline-flex min-h-12 items-center gap-2.5 rounded-full px-5 font-bold transition-colors ${
                  on ? "bg-storm-10 text-white" : "bg-white text-storm-30 hover:text-storm-10"
                }`}
              >
                <Icon name={d.icon} className={on ? "text-okr-50" : "text-storm-50"} />
                {t(d.label)}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="pb-panel" aria-labelledby={`pb-tab-${domain.id}`} className="problem">
          {wide && <AnswerShape chosen={`${tab}-${pick}`} />}
          <h3 id="pb-question" className="sr-only">{t(domain.question)}</h3>
          <ul aria-labelledby="pb-question" className="problem-list">
            {domain.challenges.map((c, i) => {
              const on = i === pick;
              return (
                <li key={c.text.en} data-on={on || undefined}>
                  <button
                    type="button"
                    aria-pressed={on}
                    aria-controls="pb-solution"
                    onClick={(e) => {
                      if (!wide) tapped.current = { el: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
                      setPick(i);
                    }}
                    className="problem-row"
                  >
                    {t(c.text)}
                  </button>
                  {on && !wide && <div id="pb-solution" className="answer">{answer}</div>}
                </li>
              );
            })}
          </ul>
          {wide && <div id="pb-solution" aria-live="polite" className="answer">{answer}</div>}
        </div>
      </div>
    </section>
  );
}

/** `product`: the matching option of the consultation form, which opens with the problem filled in */
function Answer({ challenge: { text, solution, products: ids }, product }: { challenge: Challenge; product: number }) {
  const { t, href } = useLang();
  return (
    <div className="answer-body">
      <p className="font-bold text-storm-10">{t(problems.suggested)}</p>
      <p className="mt-2 text-[1.75rem] font-extrabold leading-[1.5] text-storm-10 lg:text-[2.35rem]">{t(solution.title)}</p>
      <p className="mt-3 max-w-lg text-lg leading-9 text-storm-10">{t(solution.text)}</p>
      {ids.length === 0 && <Icon name="fa-magnifying-glass-chart" className="mt-10 text-[5.5rem] text-storm-10" />}
      {ids.length > 0 && (
        <ul aria-label={t(problems.related)} className="answer-products">
          {ids.map((id) => {
            const p = products[id];
            return (
              <li key={id}>
                <a href={href(p.href)} className="group grid justify-items-center gap-3 rounded-xl text-storm-10">
                  <ProductImage id={p.image} className="answer-product" />
                  <span className="latin font-bold underline-offset-4 group-hover:underline">{p.name}</span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
      <div className="mt-auto flex flex-wrap gap-3 pt-8">
        <a href={href(solution.href)} className={btn.dark}>
          {t(problems.viewSolution)}
          <DirIcon className="text-sm" />
        </a>
        <a href={href(CONSULT)} data-consult data-note={t(text)} data-product={product} className="inline-flex h-12 items-center rounded-full border border-storm-10/40 px-6 font-bold text-storm-10 hover:border-storm-10">
          {t(problems.cta)}
        </a>
      </div>
    </div>
  );
}
