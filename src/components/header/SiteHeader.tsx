import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { menu, site } from "../../data/menu";
import { ui, useLang } from "../../i18n";
import { Icon } from "../Icon";
import { LangToggle } from "../LangToggle";
import { Logo } from "../Logo";
import { MegaPanel } from "./MegaPanel";
import { MobileNav } from "./MobileNav";
import { ProductsPanel } from "./ProductsPanel";

/* Hover intent: a short open delay stops panels flashing when the pointer just crosses the
   bar; the close delay forgives a pointer that briefly leaves the panel. */
const OPEN_DELAY = 140;
const CLOSE_DELAY = 300;
/* A click right after a hover-open must not immediately close the panel again. */
const CLICK_GRACE = 600;
const DESKTOP_MQ = "(min-width: 80rem)"; // Tailwind `xl`
const FOCUSABLE = 'a[href], button:not([disabled]):not([tabindex="-1"]), input:not([disabled])';

export default function SiteHeader() {
  const { t, href, dir } = useLang();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openRef = useRef<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);

  openRef.current = openId;

  const clearTimer = () => window.clearTimeout(timer.current);
  const close = useCallback((returnFocus = false) => {
    clearTimer();
    const prev = openRef.current;
    setOpenId(null);
    if (returnFocus && prev) document.getElementById(`trigger-${prev}`)?.focus();
  }, []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  /* Global listeners only while a panel is open: Esc + outside click */
  useEffect(() => {
    if (!openId) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close(true);
      }
    };
    const onDown = (e: globalThis.PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [openId, close]);

  /* Crossing the breakpoint resets both menus */
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MQ);
    const onChange = () => {
      setOpenId(null);
      if (mq.matches) setMobileOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /* Language change closes any open panel */
  useEffect(() => setOpenId(null), [dir]);
  useEffect(() => () => clearTimer(), []);

  /* ---------- pointer (mouse only; touch uses click) ---------- */
  const onTriggerEnter = (id: string) => (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    if (openRef.current) {
      setOpenId(id); // already in "menu mode": switch instantly
      return;
    }
    timer.current = window.setTimeout(() => {
      hoverOpenedAt.current = Date.now();
      setOpenId(id);
    }, OPEN_DELAY);
  };
  const onPlainEnter = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || !openRef.current) return;
    clearTimer();
    timer.current = window.setTimeout(() => setOpenId(null), CLOSE_DELAY);
  };
  const onZoneEnter = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && openRef.current) clearTimer();
  };
  const onZoneLeave = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    clearTimer();
    timer.current = window.setTimeout(() => setOpenId(null), CLOSE_DELAY);
  };
  const onTriggerClick = (id: string) => {
    clearTimer();
    if (openRef.current === id) {
      if (Date.now() - hoverOpenedAt.current < CLICK_GRACE) return;
      setOpenId(null);
    } else {
      hoverOpenedAt.current = 0;
      setOpenId(id);
    }
  };

  /* ---------- keyboard on the top level: "next" is ← in RTL, → in LTR ---------- */
  const onTopKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-top-item]"));
    const i = items.indexOf(e.currentTarget);
    const id = e.currentTarget.dataset.menuId;
    const nextKey = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
    const prevKey = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
    let next: number | null = null;
    if (e.key === nextKey) next = (i + 1) % items.length;
    else if (e.key === prevKey) next = (i - 1 + items.length) % items.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = items.length - 1;
    else if (e.key === "ArrowDown" && id) {
      e.preventDefault();
      setOpenId(id);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => document.getElementById(`panel-${id}`)?.querySelector<HTMLElement>(FOCUSABLE)?.focus()),
      );
      return;
    }
    if (next !== null) {
      e.preventDefault();
      items[next].focus();
      if (openRef.current) setOpenId(items[next].dataset.menuId ?? null);
    }
  };

  return (
    <>
      {/* ---------- Utility bar (scrolls away) ---------- */}
      <div role="region" aria-label={t(ui.utility)} className="bg-storm-950 text-[0.8rem] text-storm-300">
        <div className="mx-auto flex h-10 max-w-[1360px] items-center justify-between border-b border-white/[0.06] px-4 lg:px-6">
          <a href={`tel:${site.phone.tel}`} className="flex items-center gap-2 transition-colors hover:text-white">
            <Icon name="fa-phone" className="text-[0.7rem] text-brand-500" />
            <span>{t(ui.callUs)}</span>
            <span className="ltr font-bold text-white">{t(site.phone.label)}</span>
          </a>
          <ul className="flex items-center gap-0.5" aria-label={t(ui.social)}>
            {site.social.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t(s.label)}
                  className="grid size-8 place-items-center rounded-md transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon name={s.icon} brand={!s.solid} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dims + blurs the page while a desktop panel is open */}
      <div aria-hidden="true" data-state={openId ? "open" : "closed"} className="nav-backdrop fixed inset-0 z-40 bg-storm-950/40" onClick={() => close()} />

      <header ref={headerRef} className="site-header sticky top-0 z-50 text-white">
        <div
          className="mx-auto flex h-[76px] max-w-[1360px] items-center gap-5 px-4 lg:px-6"
          onPointerEnter={onZoneEnter}
          onPointerLeave={onZoneLeave}
          onBlur={(e) => {
            if (openRef.current && !headerRef.current?.contains(e.relatedTarget as Node)) close();
          }}
        >
          <a href={href("/")} className="shrink-0 rounded-2xl" aria-label={t(ui.home)}>
            <Logo />
          </a>

          <nav aria-label={t(ui.mainNav)} className="hidden h-full flex-1 xl:block">
            <ul className="flex h-full items-center">
              {menu.map((item) => {
                if (item.type === "link")
                  return (
                    <li key={item.id} className="h-full">
                      <a
                        href={href(item.href)}
                        aria-current="page"
                        data-top-item
                        onKeyDown={onTopKeyDown}
                        onPointerEnter={onPlainEnter}
                        className="nav-trigger flex h-full items-center px-3 text-[0.9rem] font-semibold"
                      >
                        <span className="nav-label">{t(item.label)}</span>
                      </a>
                    </li>
                  );

                if (item.type === "cta")
                  return (
                    <li key={item.id} className="ms-auto flex items-center gap-2">
                      <LangToggle />
                      <a
                        href={href(item.href)}
                        data-top-item
                        onKeyDown={onTopKeyDown}
                        onPointerEnter={onPlainEnter}
                        className="glow-border inline-flex h-10 items-center gap-2 rounded-xl bg-brand-500 px-5 text-[0.88rem] font-bold text-storm-950 transition-colors hover:bg-brand-400"
                      >
                        <Icon name={item.icon} className="text-sm" />
                        {t(item.label)}
                      </a>
                    </li>
                  );

                const isOpen = openId === item.id;
                return (
                  <li key={item.id} className={item.type === "dropdown" ? "relative h-full" : "h-full"}>
                    <button
                      id={`trigger-${item.id}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`panel-${item.id}`}
                      data-top-item
                      data-menu-id={item.id}
                      onKeyDown={onTopKeyDown}
                      onPointerEnter={onTriggerEnter(item.id)}
                      onClick={() => onTriggerClick(item.id)}
                      className="nav-trigger flex h-full items-center gap-1.5 px-3 text-[0.9rem] font-semibold"
                    >
                      <span className="nav-label inline-flex items-center gap-1.5">
                        {t(item.label)}
                        <Icon name="fa-chevron-down" className="nav-chevron text-[0.55rem] opacity-60" />
                      </span>
                    </button>

                    {item.type === "products" && <ProductsPanel item={item} open={isOpen} onNavigate={() => close()} />}
                    {item.type === "mega" && <MegaPanel item={item} open={isOpen} onNavigate={() => close()} />}
                    {item.type === "dropdown" && (
                      <div id={`panel-${item.id}`} data-state={isOpen ? "open" : "closed"} className="nav-panel absolute start-0 top-full w-64 pt-2">
                        <ul className="panel-card rounded-2xl border border-storm-100 bg-white p-2 text-storm-800 shadow-panel">
                          {item.items.map((l) => (
                            <li key={l.href}>
                              <a
                                href={href(l.href)}
                                onClick={() => close()}
                                className="dropdown-item flex h-11 items-center gap-3 rounded-xl px-3 text-[0.9rem] hover:bg-storm-50 hover:text-storm-950"
                              >
                                <span className="grid size-8 place-items-center rounded-lg bg-storm-50 text-[0.8rem] text-storm-500 ring-1 ring-storm-100">
                                  <Icon name={l.icon} />
                                </span>
                                {t(l.label)}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* < xl: language + compact CTA + menu button */}
          <div className="ms-auto flex items-center gap-2 xl:hidden">
            <LangToggle />
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(true)}
              className="grid size-10 place-items-center rounded-xl border border-white/15 text-lg text-white transition-colors hover:border-brand-500"
            >
              <Icon name="fa-bars" label={t(ui.openMenu)} />
            </button>
          </div>

          {/* Anchor-positioned indicator: glides to whichever trigger is open */}
          <span aria-hidden="true" className="nav-indicator" />
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={closeMobile} />
    </>
  );
}