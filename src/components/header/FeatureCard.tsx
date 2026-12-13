import type { Feature } from "../../data/menu";
import { site } from "../../data/menu";
import { ui, useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";

/** Dark "spotlight" card used in every mega panel. One job per panel. */
export function FeatureCard({ feature, icon, idPrefix }: { feature: Feature; icon: string; idPrefix: string }) {
  const { t, href } = useLang();
  return (
    <div className="glow-border relative flex flex-col overflow-hidden rounded-2xl bg-storm-950 p-6 text-white">
      <div aria-hidden="true" className="bg-dots pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
      <Icon name={icon} className="pointer-events-none absolute -bottom-8 -end-6 text-[9rem] text-white/[0.04]" />

      <span className="relative inline-flex items-center gap-2 text-xs font-bold text-brand-400">
        <span className="size-1.5 rounded-full bg-brand-500 shadow-[0_0_10px_var(--color-brand-500)]" />
        {t(feature.eyebrow)}
      </span>
      <p className="relative mt-3 text-lg font-bold leading-8">{t(feature.title)}</p>

      {feature.kind === "cta" && (
        <>
          <p className="relative mt-2 text-sm leading-7 text-storm-300">{t(feature.text)}</p>
          <a
            href={href(feature.cta.href)}
            className="group relative mt-auto inline-flex h-11 items-center justify-center gap-2 self-start rounded-xl bg-brand-500 px-5 text-sm font-bold text-storm-950 transition-colors hover:bg-brand-400"
          >
            {t(feature.cta.label)}
            <DirIcon className="text-xs transition-transform group-hover:translate-x-[-3px] ltr:group-hover:translate-x-[3px]" />
          </a>
        </>
      )}

      {feature.kind === "warranty" && (
        <form action={href(feature.action)} method="get" className="relative mt-auto pt-6">
          <label htmlFor={`${idPrefix}-serial`} className="mb-2 block text-sm text-storm-300">
            {t(feature.text)}
          </label>
          <div className="flex gap-2">
            <input
              id={`${idPrefix}-serial`}
              name="serial"
              required
              dir="ltr"
              autoComplete="off"
              spellCheck={false}
              placeholder="FG400GTK2400…"
              className="latin h-11 min-w-0 flex-1 rounded-xl border border-white/15 bg-white/5 px-3 text-sm tracking-wide text-white placeholder:text-storm-400 focus:border-brand-500 focus:outline-none"
            />
            <button
              type="submit"
              aria-label={t(ui.warrantyCheck)}
              className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-500 text-storm-950 transition-colors hover:bg-brand-400"
            >
              <Icon name="fa-magnifying-glass" />
            </button>
          </div>
        </form>
      )}

      {feature.kind === "contact" && (
        <div className="relative mt-auto space-y-3 pt-6">
          <a href={`tel:${site.phone.tel}`} className="flex items-center gap-3 text-2xl font-bold text-white hover:text-brand-300">
            <Icon name="fa-phone" className="text-base text-brand-400" />
            <span className="ltr">{t(site.phone.label)}</span>
          </a>
          <a
            href={href(feature.cta.href)}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-bold text-white transition-colors hover:border-brand-500 hover:text-brand-300"
          >
            {t(feature.cta.label)}
            <DirIcon className="text-xs" />
          </a>
        </div>
      )}
    </div>
  );
}
