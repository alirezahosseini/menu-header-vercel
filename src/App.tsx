import { useLayoutEffect, useRef } from "react";
import SiteHeader from "./components/header/SiteHeader";
import HeroSlider from "./components/sliders/HeroSlider";
import ConsultModal from "./components/home/ConsultModal";
import ProductsSection from "./components/home/ProductsSection";
import { Safe } from "./components/home/Safe";
import ValueSection from "./components/home/ValueSection";
import { guide, history, problems, projects, services, why } from "./data/home";
import { useSafe } from "./hooks/useSafe";
import { LangProvider, ui, useLang } from "./i18n";

const footer = { fa: "پایین صفحه و راه‌های ارتباطی", en: "Footer and contact details" };

function Page() {
  const { t } = useLang();
  const { locked, opening, sections: S, unlock } = useSafe();
  const pressed = useRef<"first" | "rest">(undefined); // the safe that was opened: the page stays there
  const first = useRef<HTMLDivElement>(null);
  const rest = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = { first, rest }[pressed.current ?? "first"].current;
    if (!S || !pressed.current || !el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ behavior: "instant" });
  }, [S]);
  const open = (from: "first" | "rest") => (password: string) => {
    pressed.current = from;
    return unlock(password);
  };
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-lg bg-okr-50 px-4 py-2 font-bold text-storm-10 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t(ui.skip)}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Sections in the order of the client's "Home Page" sheet */}
        <HeroSlider />
        <ValueSection />
        <div ref={first} tabIndex={-1} className="outline-none">
          {locked && <Safe titles={[problems.title]} opening={opening} onOpen={open("first")} />}
          {S && <S.ProblemSection />}
        </div>
        <ProductsSection />
        <div ref={rest} tabIndex={-1} className="outline-none">
          {locked && <Safe titles={[guide.title, services.title, projects.title, why.title, history.title, footer]} opening={opening} onOpen={open("rest")} />}
          {S && (
            <>
              <S.SizeGuideSection />
              <S.ServicesSection />
              <S.ProjectsSection />
              <S.WhySection />
              <S.HistorySection />
            </>
          )}
        </div>
      </main>
      {S && <S.SiteFooter />}
      <ConsultModal />
    </>
  );
}

export default function App() {
  return (
    <LangProvider>
      <Page />
    </LangProvider>
  );
}
