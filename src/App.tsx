import { useLayoutEffect, useRef } from "react";
import SiteHeader from "./components/header/SiteHeader";
import HeroSlider from "./components/sliders/HeroSlider";
import ConsultModal from "./components/home/ConsultModal";
import { Safe } from "./components/home/Safe";
import ValueSection from "./components/home/ValueSection";
import { catalog, guide, history, problems, projects, services, why } from "./data/home";
import { useSafe } from "./hooks/useSafe";
import { LangProvider, ui, useLang } from "./i18n";

const footer = { fa: "پایین صفحه و راه‌های ارتباطی", en: "Footer and contact details" };

function Page() {
  const { t } = useLang();
  const { locked, opening, sections: S, unlock } = useSafe();
  const opened = useRef(false); // here, not remembered from before a reload
  const place = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!S || !opened.current) return;
    place.current!.focus({ preventScroll: true });
    place.current!.scrollIntoView({ behavior: "instant" });
  }, [S]);
  const open = (password: string) => {
    opened.current = true;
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
        <div ref={place} tabIndex={-1} className="outline-none">
          {locked && (
            <Safe
              titles={[problems.title, catalog.title, guide.title, services.title, projects.title, why.title, history.title, footer]}
              opening={opening}
              onOpen={open}
            />
          )}
          {S && (
            <>
              <S.ProblemSection />
              <S.ProductsSection />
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
