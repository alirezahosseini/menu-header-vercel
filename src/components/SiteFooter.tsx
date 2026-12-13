import { site } from "../data/menu";
import { Icon } from "./Icon";

export default function SiteFooter() {
  return (
    <footer className="bg-storm-900 text-storm-200">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm lg:px-6">
        <p>© ماهان شبکه جنوب (Manetco). پیش‌نمایش مگامنو و اسلایدرها.</p>
        <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 hover:text-white">
          <Icon name="fa-phone" className="text-xs text-brand-400" />
          <span className="ltr font-bold">{site.phone.label}</span>
        </a>
      </div>
    </footer>
  );
}
