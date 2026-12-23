import type { KeyboardEvent, ReactNode } from "react";
import type { T } from "../../i18n";
import { useLang } from "../../i18n";

export const container = "mx-auto max-w-[1360px] px-4 lg:px-6";

/** Vertical rhythm shared by every section */
export const sectionY = "py-20 sm:py-28";

/** Section title block: heading, optional lead text and actions. */
export function SectionHead({ id, title, text, actions, onYellow = false }: { id: string; title: T; text?: T; actions?: ReactNode; onYellow?: boolean }) {
  const { t } = useLang();
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
      <div className="max-w-3xl">
        <h2 id={id} className="display text-storm-10">
          {t(title)}
        </h2>
        {text && <p className={`mt-4 max-w-2xl text-lg leading-9 ${onYellow ? "text-storm-10" : "text-storm-30"}`}>{t(text)}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

/* Button styles shared across sections */
export const btn = {
  primary:
    "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-okr-50 px-6 font-bold text-storm-10 transition-colors hover:bg-okr-40 active:bg-okr-40",
  secondary:
    "inline-flex h-12 items-center justify-center gap-2 rounded-full border border-storm-90 bg-white px-6 font-bold text-storm-20 transition-colors hover:border-storm-40 hover:text-storm-40",
  dark: "inline-flex h-12 items-center justify-center gap-2 rounded-full bg-storm-20 px-6 font-bold text-white transition-colors hover:bg-storm-30",
  link: "inline-flex min-h-11 items-center gap-2 font-bold text-storm-30 underline-offset-4 hover:text-storm-40 hover:underline",
};

/** Chip / pill used for filters (aria-pressed toggle buttons) */
export const chip = (on: boolean) =>
  `inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[0.88rem] font-semibold transition-colors ${
    on ? "border-storm-20 bg-storm-20 text-white" : "border-storm-90 bg-white text-storm-30 hover:border-storm-40 hover:text-storm-40"
  }`;

/**
 * Roving keyboard support for a WAI-ARIA tablist: arrow keys (mirrored in RTL), Home and End
 * move focus and select (automatic activation).
 */
export function tabKeys(e: KeyboardEvent, count: number, current: number, select: (i: number) => void, dir: "rtl" | "ltr", vertical = false) {
  const nextKey = vertical ? "ArrowDown" : dir === "rtl" ? "ArrowLeft" : "ArrowRight";
  const prevKey = vertical ? "ArrowUp" : dir === "rtl" ? "ArrowRight" : "ArrowLeft";
  let i = -1;
  if (e.key === nextKey) i = (current + 1) % count;
  else if (e.key === prevKey) i = (current - 1 + count) % count;
  else if (e.key === "Home") i = 0;
  else if (e.key === "End") i = count - 1;
  if (i < 0) return;
  e.preventDefault();
  select(i);
  const list = (e.currentTarget as HTMLElement).closest('[role="tablist"]');
  requestAnimationFrame(() => (list?.querySelectorAll<HTMLElement>('[role="tab"]')[i])?.focus());
}

/** Persian / English digits */
export const digits = (n: number | string, lang: "fa" | "en") =>
  lang === "fa" ? String(n).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]) : String(n);
