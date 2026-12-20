import { site } from "../data/menu";
import { ui, useLang } from "../i18n";
import { Icon } from "./Icon";

/** Social + messenger links in the client's order; names stand in where there is no icon. */
export function SocialLinks({ className = "", linkClassName = "" }: { className?: string; linkClassName?: string }) {
  const { t } = useLang();
  return (
    <ul className={`flex items-center gap-0.5 ${className}`} aria-label={t(ui.social)}>
      {site.social.map((s) => {
        const external = /^https?:/.test(s.href);
        return (
          <li key={s.label.en}>
            <a
              href={s.href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={s.icon ? t(s.label) : undefined}
              title={t(s.label)}
              className={`grid h-8 place-items-center rounded-md transition-colors ${s.icon ? "w-8" : "px-1.5 text-[0.72rem]"} ${linkClassName}`}
            >
              {s.icon ? <Icon name={s.icon} brand /> : t(s.label)}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** Customer portal + product compare */
export function UtilityLinks({ className = "", linkClassName = "" }: { className?: string; linkClassName?: string }) {
  const { t, href } = useLang();
  return (
    <ul className={`flex items-center gap-4 ${className}`}>
      {site.utility.map((u) => (
        <li key={u.href}>
          <a href={href(u.href)} className={`inline-flex items-center gap-1.5 transition-colors ${linkClassName}`}>
            <Icon name={u.icon} className="text-[0.7rem] text-brand-500" />
            {t(u.label)}
          </a>
        </li>
      ))}
    </ul>
  );
}
