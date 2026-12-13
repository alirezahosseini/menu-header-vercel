import { useEffect, useRef } from "react";
import { menu, site, type NavGroup } from "../../data/menu";
import { Icon } from "../Icon";

/**
 * < xl navigation: an off-canvas dialog (enters from the inline-start = right in RTL) with
 * native <details> accordions. `name` on the top-level <details> makes them exclusive
 * (one open at a time) in modern browsers, and degrades to independent accordions elsewhere.
 */
export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement as HTMLElement;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden"; // scroll lock

    // focus the close button once the drawer is visible
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      // focus trap
      const f = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button, summary, input'),
      ).filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      html.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      returnTo.current?.focus();
    };
  }, [open, onClose]);

  return (
    <div className="xl:hidden">
      <div
        aria-hidden="true"
        data-state={open ? "open" : "closed"}
        className="nav-backdrop fixed inset-0 z-[60] bg-storm-950/50"
        onClick={onClose}
      />
      <div
        id="mobile-nav"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی"
        data-state={open ? "open" : "closed"}
        className="drawer fixed inset-y-0 start-0 z-[70] flex w-[min(90vw,400px)] flex-col bg-white shadow-panel"
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between border-b border-storm-100 px-4">
          <a href="/" className="flex h-11 items-center rounded-xl rounded-es-[22px] bg-brand-500 px-4" aria-label="ماهان شبکه جنوب، صفحه اصلی">
            <img src="/images/manetco-logo-white.png" alt="" width={105} height={28} className="h-7 w-auto" />
          </a>
          <button
            type="button"
            data-autofocus
            onClick={onClose}
            className="grid size-11 place-items-center rounded-xl text-xl text-storm-700 hover:bg-storm-50"
          >
            <Icon name="fa-xmark" label="بستن منو" />
          </button>
        </div>

        <nav aria-label="منوی اصلی موبایل" className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          <ul className="space-y-1">
            {menu.map((item) => {
              if (item.type === "cta") return null;
              if (item.type === "link")
                return (
                  <li key={item.id}>
                    <a href={item.href} aria-current={item.href === "/" ? "page" : undefined} className="flex min-h-12 items-center rounded-xl px-3 font-semibold text-storm-900 hover:bg-storm-50 aria-[current=page]:text-brand-700">
                      {item.label}
                    </a>
                  </li>
                );
              return (
                <li key={item.id}>
                  <details name="mnav" className="group/top rounded-xl open:bg-storm-50">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-xl px-3 font-semibold text-storm-900">
                      <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-[0.8rem] text-brand-600">
                        <Icon name={item.icon} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      <Icon name="fa-chevron-down" className="acc-chevron text-xs text-storm-400 transition-transform" />
                    </summary>
                    <div className="px-2 pb-3">
                      {item.type === "dropdown" ? (
                        <ul>
                          {item.items.map((l) => (
                            <li key={l.href}>
                              <MLink href={l.href} label={l.label} />
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <>
                          {item.groups.map((g) => (
                            <MGroup key={g.title} group={g} showEn={!!item.showEn} />
                          ))}
                          <a href={item.all.href} className="mt-1 flex min-h-11 items-center gap-2 px-3 text-sm font-bold text-brand-700">
                            {item.all.label}
                            <Icon name="fa-arrow-left" className="text-xs" />
                          </a>
                        </>
                      )}
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 space-y-2 border-t border-storm-100 p-4">
          <a href="/consulting/" className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 font-bold text-storm-900">
            <Icon name="fa-comments" className="text-sm" />
            مشاوره تخصصی
          </a>
          <a href={`tel:${site.phone.tel}`} className="flex h-11 items-center justify-center gap-2 text-sm text-storm-700">
            <Icon name="fa-phone" className="text-xs text-brand-600" />
            <span className="ltr font-bold">{site.phone.label}</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/* Nested group: its own accordion when it has links; a plain link when it has none */
function MGroup({ group, showEn }: { group: NavGroup; showEn: boolean }) {
  const links = group.items;
  const subs = group.subgroups ?? [];
  if (!links.length && !subs.length)
    return <MLink href={group.href ?? "#"} label={group.title} strong />;

  return (
    <details className="rounded-lg">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between rounded-lg px-3 text-[0.9rem] font-bold text-storm-800 hover:bg-white">
        {group.title}
        <Icon name="fa-plus" className="acc-chevron text-[0.65rem] text-storm-400 transition-transform" />
      </summary>
      <ul className="mb-2 border-s-2 border-brand-200 ms-3 ps-1">
        {group.href && (
          <li>
            <MLink href={group.href} label={`همه ${group.title}`} muted />
          </li>
        )}
        {links.map((l) => (
          <li key={l.href + l.label}>
            <MLink href={l.href} label={l.label} en={showEn ? l.en : undefined} />
          </li>
        ))}
        {subs.map((sg) => (
          <li key={sg.title} className="mt-1">
            <span className="block px-3 pb-1 pt-2 text-xs font-bold text-muted">{sg.title}</span>
            <ul>
              {sg.items.map((l) => (
                <li key={l.href}>
                  <MLink href={l.href} label={l.label} en={showEn ? l.en : undefined} />
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </details>
  );
}

function MLink({ href, label, en, strong, muted }: { href: string; label: string; en?: string; strong?: boolean; muted?: boolean }) {
  return (
    <a
      href={href}
      className={`flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 text-[0.9rem] hover:bg-white ${strong ? "font-bold text-storm-800" : muted ? "text-brand-700" : "text-storm-700"}`}
    >
      <span>{label}</span>
      {en && <span className="ltr text-xs text-muted">{en}</span>}
    </a>
  );
}
