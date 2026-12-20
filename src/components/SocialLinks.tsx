import { useEffect, useId, useRef, useState } from "react";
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

/**
 * Top bar: one primary (brand-yellow) button that rolls the social links out beside it.
 * Opens on mouse hover, keyboard focus or tap; closes on leave, Escape or focus moving away.
 * While closed the links are `visibility:hidden`, so they are out of the tab order.
 */
export function SocialRoll({ className = "" }: { className?: string }) {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const listId = useId();
  /* Escape returns focus to the button; that focus must not reopen the list */
  const refocusing = useRef(false);

  const show = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const hide = (delay = 0) => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), delay);
  };
  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  /* Tap outside closes it (touch has no pointer-leave) */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) hide();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  return (
    <div
      ref={rootRef}
      data-open={open}
      className={`social-roll ${className}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && show()}
      onPointerLeave={(e) => e.pointerType === "mouse" && hide(250)}
      onFocus={() => {
        if (refocusing.current) refocusing.current = false;
        else show();
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) hide();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          hide();
          refocusing.current = true;
          btnRef.current?.focus();
          refocusing.current = false;
        }
      }}
    >
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t(ui.social)}
        onClick={() => (open ? hide() : show())}
        className="social-roll__btn"
      >
        <Icon name="fa-share-nodes" />
      </button>
      <div className="social-roll__track">
        <ul id={listId} className="social-roll__list" aria-label={t(ui.social)}>
          {site.social.map((s, i) => {
            const external = /^https?:/.test(s.href);
            return (
              <li key={s.label.en} style={{ "--i": i } as React.CSSProperties}>
                <a
                  href={s.href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={s.icon ? t(s.label) : undefined}
                  title={t(s.label)}
                  className={`social-roll__link ${s.icon ? "w-8" : "px-1.5 text-[0.72rem] font-semibold"}`}
                >
                  {s.icon ? <Icon name={s.icon} brand /> : t(s.label)}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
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
