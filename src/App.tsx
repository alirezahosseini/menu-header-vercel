import SiteHeader from "./components/header/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import HeroSlider from "./components/sliders/HeroSlider";
import ConsultModal from "./components/home/ConsultModal";
import ContactStrip from "./components/home/ContactStrip";
import ProblemSection from "./components/home/ProblemSection";
import ProductsSection from "./components/home/ProductsSection";
import ProjectsSection from "./components/home/ProjectsSection";
import ServicesSection from "./components/home/ServicesSection";
import HistorySection from "./components/home/HistorySection";
import SizeGuideSection from "./components/home/SizeGuideSection";
import ValueSection from "./components/home/ValueSection";
import WhySection from "./components/home/WhySection";
import { LangProvider, ui, useLang } from "./i18n";

function Page() {
  const { t } = useLang();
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
        <ProblemSection />
        <ProductsSection />
        <SizeGuideSection />
        <ServicesSection />
        <ProjectsSection />
        <WhySection />
        <HistorySection />
        <ContactStrip />
      </main>
      <SiteFooter />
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
