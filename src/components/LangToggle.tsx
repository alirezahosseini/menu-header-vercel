import { ui, useLang } from "../i18n";

/**
 * Language switch. Shows the *target* language in its own script ("EN" / "فا"), with
 * `lang` + `hreflang` so screen readers pronounce it correctly. It's a real link (works
 * without JS, shareable, crawlable); JS upgrades it to an in-place View Transition swap.
 */
export function LangToggle({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const { lang, setLang, t } = useLang();
  const target = lang === "fa" ? "en" : "fa";
  return (
    <a
      href={target === "en" ? "/en" : "/"}
      hrefLang={target}
      lang={target}
      aria-label={t(ui.switchTo)}
      onClick={(e) => {
        e.preventDefault();
        setLang(target);
      }}
      className={`inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-xl border px-3 text-[0.8rem] font-bold transition-colors ${
        variant === "dark"
          ? "border-white/15 text-white hover:border-brand-500 hover:text-brand-300"
          : "border-storm-200 text-storm-800 hover:border-brand-500 hover:text-brand-700"
      }`}
    >
      <i className="fa-solid fa-globe text-[0.75rem] opacity-70" aria-hidden="true" />
      <span className={target === "en" ? "latin" : ""}>{target === "en" ? "EN" : "فا"}</span>
    </a>
  );
}
