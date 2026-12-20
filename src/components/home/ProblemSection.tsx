import { useState } from "react";
import { CONSULT, problems } from "../../data/home";
import { products } from "../../data/menu";
import { useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { ProductImage } from "../ProductImage";
import { SectionHead, btn, container, tabKeys } from "./Section";

/**
 * Home Page sheet §3: Problem-Based Solutions.
 * Domain tabs → the domain's question and challenges → the matching solution (menu data) with
 * its related products. Choosing a challenge updates the solution panel; the panel links on.
 */
export default function ProblemSection() {
  const { t, href, dir } = useLang();
  const [tab, setTab] = useState(0);
  const [pick, setPick] = useState(0);
  const domain = problems.domains[tab];
  const ch = domain.challenges[Math.min(pick, domain.challenges.length - 1)];

  const selectTab = (i: number) => {
    setTab(i);
    setPick(0);
  };

  return (
    <section aria-labelledby="problems-title" className="bg-storm-90/60 py-16 sm:py-20">
      <div className={container}>
        <SectionHead
          id="problems-title"
          eyebrow={problems.eyebrow}
          title={problems.title}
          text={problems.text}
          actions={
            <a href={href(CONSULT)} data-consult className={btn.dark}>
              <Icon name="fa-comments" className="text-okr-50" />
              {t(problems.cta)}
            </a>
          }
        />

        <div role="tablist" aria-label={t(problems.eyebrow)} className="-mx-4 mt-10 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0">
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
                className={`inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full border px-5 font-bold transition-colors ${
                  on ? "border-storm-20 bg-storm-20 text-white" : "border-storm-90 bg-white text-storm-30 hover:border-storm-40 hover:text-storm-40"
                }`}
              >
                <Icon name={d.icon} className={on ? "text-okr-50" : "text-storm-50"} />
                {t(d.label)}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" id="pb-panel" aria-labelledby={`pb-tab-${domain.id}`} className="mt-6 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
          {/* Challenges */}
          <div className="rounded-3xl border border-storm-90 bg-white p-5 sm:p-7">
            <h3 id="pb-question" className="flex items-center gap-2 text-lg font-extrabold text-storm-10">
              {t(domain.question)}
            </h3>
            <ul aria-labelledby="pb-question" className="mt-5 grid gap-2">
              {domain.challenges.map((c, i) => {
                const on = c === ch;
                return (
                  <li key={c.text.en}>
                    <button
                      type="button"
                      aria-pressed={on}
                      aria-controls="pb-solution"
                      onClick={() => setPick(i)}
                      className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-start leading-7 transition-colors ${
                        on ? "border-storm-40 bg-okr-99 text-storm-10" : "border-transparent bg-storm-90/50 text-storm-20 hover:border-storm-90 hover:bg-white"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`grid size-6 shrink-0 place-items-center rounded-full border-2 text-[0.6rem] ${
                          on ? "border-storm-20 bg-okr-50 text-storm-10" : "border-storm-50 bg-white text-transparent"
                        }`}
                      >
                        <Icon name="fa-check" />
                      </span>
                      <span className="flex-1">{t(c.text)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Matching solution */}
          <div id="pb-solution" aria-live="polite" className="on-dark relative flex flex-col overflow-hidden rounded-3xl bg-storm-20 p-6 text-white sm:p-8">
            <div aria-hidden="true" className="bg-tech-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(90%_80%_at_80%_0%,black,transparent)]" />
            <div className="relative flex flex-1 flex-col">
              <p className="text-sm font-bold text-okr-50">{t(problems.suggested)}</p>
              <p className="mt-3 text-2xl font-extrabold leading-[1.5]">{t(ch.solution.title)}</p>
              <p className="mt-3 leading-8 text-storm-90/80">{t(ch.solution.text)}</p>

              {ch.products.length > 0 && (
                <>
                  <p className="mt-6 text-sm font-bold text-storm-90/70">{t(problems.related)}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {ch.products.map((id) => {
                      const p = products[id];
                      return (
                        <li key={id}>
                          <a href={href(p.href)} className="flex items-center gap-2 rounded-xl bg-white/[0.07] py-1.5 pe-3 ps-1.5 text-sm font-semibold hover:bg-white/[0.14]">
                            <span className="grid size-9 place-items-center rounded-lg bg-white">
                              <ProductImage id={p.image} className="max-h-6 w-8 object-contain" />
                            </span>
                            <span className="latin">{p.name}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}

              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <a href={href(ch.solution.href)} className={btn.primary}>
                  {t(problems.viewSolution)}
                  <DirIcon className="text-sm" />
                </a>
                <a href={href(CONSULT)} data-consult className="inline-flex h-12 items-center rounded-full border border-white/20 px-6 font-semibold text-white hover:border-white/50 hover:bg-white/5">
                  {t(problems.cta)}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
