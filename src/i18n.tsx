import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Lang = "fa" | "en";
/** A string in both languages. Persian UI shows `fa`, English UI shows `en`. */
export type T = { fa: string; en: string };

type Ctx = {
  lang: Lang;
  dir: "rtl" | "ltr";
  /** pick the current-language string */
  t: (s: T) => string;
  /** prefix an internal path for the current language (`/en/...` for English) */
  href: (path: string) => string;
  setLang: (l: Lang) => void;
};

const LangContext = createContext<Ctx | null>(null);

const langFromPath = (p: string): Lang => (p === "/en" || p.startsWith("/en/") ? "en" : "fa");

function applyDocument(lang: Lang) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "fa" ? "rtl" : "ltr";
  document.title =
    lang === "fa" ? "ماهان شبکه جنوب | امنیت شبکه، ذخیره‌سازی و زیرساخت" : "Manetco | Network Security, Storage & Infrastructure";
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => langFromPath(window.location.pathname));

  useEffect(() => applyDocument(lang), [lang]);

  useEffect(() => {
    const onPop = () => setLangState(langFromPath(window.location.pathname));
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const setLang = useCallback((next: Lang) => {
    if (next === langFromPath(window.location.pathname)) return;
    const swap = () => {
      window.history.pushState(null, "", next === "en" ? "/en" : "/");
      applyDocument(next);
      setLangState(next);
    };
    // View Transitions API: cross-fade the whole page between RTL and LTR
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !reduce) document.startViewTransition(swap);
    else swap();
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      dir: lang === "fa" ? "rtl" : "ltr",
      t: (s) => s[lang],
      href: (path) => (/^(https?:|tel:|mailto:|#)/.test(path) || lang === "fa" ? path : `/en${path === "/" ? "" : path}`),
      setLang,
    }),
    [lang, setLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used inside <LangProvider>");
  return ctx;
}

/** UI strings that are not part of the menu data */
export const ui = {
  skip: { fa: "پرش به محتوای اصلی", en: "Skip to main content" },
  callUs: { fa: "مشاوره و فروش", en: "Sales & advice" },
  social: { fa: "شبکه‌های اجتماعی", en: "Social media" },
  utility: { fa: "تماس و شبکه‌های اجتماعی", en: "Contact and social media" },
  mainNav: { fa: "منوی اصلی", en: "Main navigation" },
  home: { fa: "ماهان شبکه جنوب، صفحه اصلی", en: "Manetco, home page" },
  openMenu: { fa: "باز کردن منو", en: "Open menu" },
  closeMenu: { fa: "بستن منو", en: "Close menu" },
  switchTo: { fa: "English version", en: "نسخه فارسی" },
  products: { fa: "محصول", en: "products" },
  viewCategory: { fa: "مشاهده همه", en: "View all" },
  comingSoon: { fa: "به‌زودی", en: "Coming soon" },
  slide: { fa: "اسلاید", en: "Slide" },
  of: { fa: "از", en: "of" },
  show: { fa: "نمایش", en: "Show" },
  prev: { fa: "اسلاید قبلی", en: "Previous slide" },
  next: { fa: "اسلاید بعدی", en: "Next slide" },
  pause: { fa: "توقف پخش خودکار", en: "Pause autoplay" },
  play: { fa: "پخش خودکار", en: "Start autoplay" },
  warrantyCheck: { fa: "استعلام", en: "Check" },
  footer: {
    fa: "© ماهان شبکه جنوب. تمامی حقوق محفوظ است.",
    en: "© Manetco (Mahan Shabakeh Jonoub). All rights reserved.",
  },
} satisfies Record<string, T>;
