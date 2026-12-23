import { contact } from "../data/home";
import { menu, productCategories, type NavLink } from "../data/menu";
import { ui, useLang, type T } from "../i18n";
import { DirIcon } from "./Icon";
import { LiquidCall } from "./LiquidCall";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { SocialLinks, UtilityLinks } from "./SocialLinks";
import { btn, container } from "./home/Section";

/** Site map from the header's own data, so the two can never disagree. */
const columns: { title: T; href: string; links: NavLink[] }[] = menu.flatMap((m) => {
  if (m.type === "products") return [{ title: m.label, href: m.all.href, links: productCategories.filter((c) => c.products.length).map((c) => ({ label: c.title, href: c.href })) }];
  if (m.type === "mega") return [{ title: m.label, href: m.all.href, links: m.groups.flatMap((g) => (g.href ? [{ label: g.title, href: g.href }] : [])) }];
  return [];
});

/**
 * The road above ends here: «ایستگاه بعدی، پروژه شماست». One loud thing, the phone number;
 * then the ways to reach the company, the site map and the small print.
 */
export default function SiteFooter() {
  const { t, href } = useLang();
  const consult = menu.find((m) => m.type === "cta");
  return (
    <footer className="on-dark overflow-x-clip bg-storm-10 text-storm-90">
      <section aria-labelledby="contact-title" className={`${container} pt-20 sm:pt-28`}>
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <div className="max-w-2xl">
            <h2 id="contact-title" className="display text-white">{t(contact.title)}</h2>
            <p className="mt-4 text-lg leading-9 text-storm-90/80">{t(contact.text)}</p>
          </div>
          {consult?.type === "cta" && (
            <a href={href(consult.href)} data-consult className={btn.primary}>
              {t(consult.label)}
              <DirIcon className="text-sm" />
            </a>
          )}
        </div>

        <div className="call-box mt-10 sm:mt-14">
          <LiquidCall />
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 sm:mt-16 lg:grid-cols-[1fr_1.3fr_0.8fr_1.7fr]">
          <div>
            <h3 className="text-sm text-storm-90/70">{t(contact.email)}</h3>
            <a href={`mailto:${contact.emailValue}`} className="latin mt-2 inline-block text-lg font-bold text-white underline-offset-8 hover:text-okr-50 hover:underline">
              {contact.emailValue}
            </a>
          </div>
          {contact.offices.map((o) => (
            <div key={o.title.en}>
              <h3 className="text-sm text-storm-90/70">{t(o.title)}</h3>
              <p className="mt-2 max-w-xs font-bold leading-8 text-white">{t(o.address)}</p>
            </div>
          ))}
          <NewsletterForm />
        </div>
      </section>

      <nav aria-label={t(contact.siteMap)} className={`${container} mt-16 sm:mt-24`}>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 sm:grid-cols-3 lg:grid-cols-6">
          {columns.map((c) => (
            <li key={c.href}>
              <a href={href(c.href)} className="inline-block py-1 font-extrabold text-white hover:text-okr-50">{t(c.title)}</a>
              <ul className="mt-2">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <a href={href(l.href)} className="inline-block py-1.5 text-[0.92rem] leading-6 text-storm-90/80 transition-colors hover:text-okr-50">{t(l.label)}</a>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>

      <div className={`${container} mt-16 pb-10`}>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 border-t border-white/10 pt-8 text-sm">
          <a href={href("/")} aria-label={t(ui.home)}><Logo size="sm" /></a>
          <UtilityLinks linkClassName="py-2 hover:text-white" />
          <SocialLinks className="flex-wrap" linkClassName="hover:bg-white/10 hover:text-white" />
          <p className="w-full text-storm-90/70 lg:w-auto">{t(ui.footer)}</p>
        </div>
      </div>
    </footer>
  );
}
