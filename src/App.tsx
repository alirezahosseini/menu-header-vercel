import SiteHeader from "./components/header/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import HeroSlider from "./components/sliders/HeroSlider";
import SolutionsSlider from "./components/sliders/SolutionsSlider";
import { LangProvider, ui, useLang } from "./i18n";

function Page() {
  const { t } = useLang();
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[100] rounded-lg bg-brand-500 px-4 py-2 font-bold text-storm-950 focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
      >
        {t(ui.skip)}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSlider />
        <SolutionsSlider />
      </main>
      <SiteFooter />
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
