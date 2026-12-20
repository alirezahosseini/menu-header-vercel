import { useEffect, useRef } from "react";
import { menu, site, type MenuItem, type NavGroup, type Product } from "../../data/menu";
import { ui, useLang } from "../../i18n";
import { DirIcon, Icon } from "../Icon";
import { SocialLinks } from "../SocialLinks";
import { LangToggle } from "../LangToggle";
import { Logo } from "../Logo";
import { ProductImage } from "../ProductImage";

/**
 * < xl navigation: off-canvas dialog entering from the inline-start edge, with native
 * <details> accordions (exclusive via `name`, animated via ::details-content). Scroll lock
 * is pure CSS (`html:has(#mobile-nav[data-state=open])`), focus is trapped and restored.
 */
export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t, href } = useLang();
  const panelRef = useRef<HTMLDivElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    returnTo.current = document.activeElement as HTMLElement;
    const timer = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panelRef.current) return;
      const f = Array.from(panelRef.current.querySelectorAll<HTMLElement>("a[href], button, summary, input")).filter(
        (el) => el.offsetParent !== null,
      );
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
      window.clearTimeout(timer);
      document.removeEventListener("keydown", onKey);
      returnTo.current?.focus();
    };
  }, [open, onClose]);

  return (
    <div className="xl:hidden">
      <div aria-hidden="true" data-state={open ? "open" : "closed"} className="nav-backdrop fixed inset-0 z-[60] bg-storm-950/60" onClick={onClose} />
      <div
        id="mobile-nav"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t(ui.mainNav)}
        data-state={open ? "open" : "closed"}
        className="drawer fixed inset-y-0 start-0 z-[70] flex w-[min(92vw,420px)] flex-col bg-white shadow-panel"
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between gap-3 bg-storm-950 px-4">
          <a href={href("/")} aria-label={t(ui.home)} className="rounded-2xl">
            <Logo size="sm" />
          </a>
          <div className="flex items-center gap-2">
            <LangToggle />
            <button
              type="button"
              data-autofocus
              onClick={onClose}
              className="grid size-10 place-items-center rounded-xl border border-white/15 text-lg text-white hover:border-brand-500"
            >
              <Icon name="fa-xmark" label={t(ui.closeMenu)} />
            </button>
          </div>
        </div>

        <nav aria-label={t(ui.mainNav)} className="flex-1 overflow-y-auto overscroll-contain px-3 py-3">
          <ul className="space-y-1">
            {menu.map((item) => (
              <TopItem key={item.id} item={item} />
            ))}
          </ul>
        </nav>

        <div className="shrink-0 space-y-2 border-t border-storm-100 p-4">
          <a href={href("/consulting/")} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-500 font-bold text-storm-950">
            <Icon name="fa-comments" className="text-sm" />
            {t(menu.find((m) => m.type === "cta")!.label)}
          </a>
          <a href={`tel:${site.phone.tel}`} className="flex h-11 items-center justify-center gap-2 text-sm text-storm-700">
            <Icon name="fa-phone" className="text-xs text-brand-600" />
            <span className="ltr font-bold">{t(site.phone.label)}</span>
          </a>
          <SocialLinks className="flex-wrap justify-center text-storm-500" linkClassName="hover:bg-storm-50 hover:text-storm-900" />
        </div>
      </div>
    </div>
  );
}

function TopItem({ item }: { item: MenuItem }) {
  const { t, href } = useLang();
  if (item.type === "cta") return null;
  if (item.type === "link")
    return (
      <li>
        <a href={href(item.href)} aria-current="page" className="flex min-h-12 items-center rounded-xl px-3 font-bold text-brand-700 hover:bg-storm-50">
          {t(item.label)}
        </a>
      </li>
    );

  return (
    <li>
      <details name="mnav" className="acc rounded-xl open:bg-storm-50">
        <summary className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl px-3 font-bold text-storm-900">
          <span className="grid size-8 place-items-center rounded-lg bg-storm-950 text-[0.8rem] text-brand-400">
            <Icon name={item.icon} />
          </span>
          <span className="flex-1">{t(item.label)}</span>
          <Icon name="fa-chevron-down" className="acc-chevron text-xs text-storm-400" />
        </summary>
        <div className="px-2 pb-3">
          {item.type === "dropdown" &&
            item.items.map((l) => <MLink key={l.href} href={href(l.href)} label={t(l.label)} icon={l.icon} />)}

          {item.type === "products" && (
            <>
              {item.categories.map((c) =>
                c.products.length === 0 ? (
                  <MLink key={c.id} href={href(c.href)} label={t(c.title)} icon={c.icon} strong />
                ) : (
                  <details key={c.id} className="acc rounded-lg">
                    <summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-[0.9rem] font-bold text-storm-800 hover:bg-white">
                      <Icon name={c.icon} className="w-4 text-[0.8rem] text-storm-500" />
                      <span className="flex-1">{t(c.title)}</span>
                      <Icon name="fa-plus" className="acc-chevron text-[0.65rem] text-storm-400" />
                    </summary>
                    <ul className="grid gap-1.5 pb-2 pt-1">
                      {[...c.products, ...(c.sections?.flatMap((s) => s.products) ?? [])].map((p) => (
                        <li key={p.id}>
                          <MProduct p={p} />
                        </li>
                      ))}
                      <li>
                        <MLink href={href(c.href)} label={t(ui.viewCategory)} accent />
                      </li>
                    </ul>
                  </details>
                ),
              )}
              <MLink href={href(item.all.href)} label={t(item.all.label)} accent />
            </>
          )}

          {item.type === "mega" && (
            <>
              {item.groups.map((g) => (
                <MGroup key={g.title.en} group={g} />
              ))}
              <MLink href={href(item.all.href)} label={t(item.all.label)} accent />
            </>
          )}
        </div>
      </details>
    </li>
  );
}

function MProduct({ p }: { p: Product }) {
  const { t, href } = useLang();
  return (
    <a href={href(p.href)} className="flex items-center gap-3 rounded-xl border border-storm-100 bg-white p-2 pe-3 active:bg-storm-50">
      <span className="product-stage grid h-14 w-20 shrink-0 place-items-center overflow-hidden rounded-lg">
        <ProductImage id={p.image} className="max-h-[80%] w-[85%] object-contain" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="latin block font-extrabold text-storm-900">{p.name}</span>
        <span className="block truncate text-xs text-muted">{t(p.desc)}</span>
      </span>
      <DirIcon kind="chevron" className="text-[0.6rem] text-storm-400" />
    </a>
  );
}

function MGroup({ group }: { group: NavGroup }) {
  const { t, href } = useLang();
  return (
    <details className="acc rounded-lg">
      <summary className="flex min-h-11 cursor-pointer items-center gap-2 rounded-lg px-3 text-[0.9rem] font-bold text-storm-800 hover:bg-white">
        <Icon name={group.icon} className="w-4 text-[0.8rem] text-storm-500" />
        <span className="flex-1">{t(group.title)}</span>
        <Icon name="fa-plus" className="acc-chevron text-[0.65rem] text-storm-400" />
      </summary>
      <ul className="mb-2 border-s-2 border-brand-300 ms-5 ps-1">
        {group.items.map((l) => (
          <li key={l.href + l.label.en}>
            <MLink href={href(l.href)} label={t(l.label)} />
          </li>
        ))}
        {group.href && (
          <li>
            <MLink href={href(group.href)} label={t(ui.viewCategory)} accent />
          </li>
        )}
      </ul>
    </details>
  );
}

function MLink({ href, label, icon, strong, accent }: { href: string; label: string; icon?: string; strong?: boolean; accent?: boolean }) {
  return (
    <a
      href={href}
      className={`flex min-h-11 items-center gap-2 rounded-lg px-3 text-[0.9rem] hover:bg-white ${
        accent ? "font-bold text-brand-700" : strong ? "font-bold text-storm-800" : "text-storm-700"
      }`}
    >
      {icon && <Icon name={icon} className="w-4 text-[0.8rem] text-storm-500" />}
      <span className="flex-1">{label}</span>
      {accent && <DirIcon className="text-xs" />}
    </a>
  );
}
