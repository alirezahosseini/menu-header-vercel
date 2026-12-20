import { site } from "../data/menu";
import { ui, useLang } from "../i18n";
import { Icon } from "./Icon";
import { SocialLinks, UtilityLinks } from "./SocialLinks";

export default function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="on-dark bg-storm-20 text-storm-90">
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm lg:px-6">
        <p>{t(ui.footer)}</p>
        <a href={`tel:${site.phone.tel}`} className="inline-flex items-center gap-2 hover:text-white">
          <Icon name="fa-phone" className="text-xs text-okr-50" />
          <span className="ltr font-bold">{t(site.phone.label)}</span>
        </a>
      </div>
      {/* Repeats the top bar while the client decides between top bar and footer */}
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] px-4 py-4 text-[0.8rem] lg:px-6">
        <UtilityLinks linkClassName="hover:text-white" />
        <SocialLinks className="flex-wrap" linkClassName="hover:bg-white/10 hover:text-white" />
      </div>
    </footer>
  );
}
