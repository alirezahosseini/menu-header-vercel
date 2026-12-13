import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { menu, site } from "../../data/menu";
import { Icon } from "../Icon";
import { MegaPanel } from "./MegaPanel";
import { MobileNav } from "./MobileNav";

/* Hover intent: small open delay avoids flashing panels when the pointer just crosses the bar;
   the close delay forgives a pointer that briefly leaves the panel. */
const OPEN_DELAY = 140;
const CLOSE_DELAY = 300;
/* A click right after a hover-open must not immediately close the panel again. */
const CLICK_GRACE = 600;
const DESKTOP_MQ = "(min-width: 80rem)"; // Tailwind `xl`

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled])';

export default function SiteHeader() {
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const openRef = useRef<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const hoverOpenedAt = useRef(0);

  openRef.current = openId;

  const clearTimer = () => window.clearTimeout(timer.current);
  const trigger = (id: string) => document.getElementById(`trigger-${id}`) as HTMLButtonElement | null;

  const close = useCallback((returnFocus = false) => {
    clearTimer();
    const prev = openRef.current;
    setOpenId(null);
    if (returnFocus && prev) trigger(prev)?.focus();
  }, []);

  /* Global listeners only while a panel is open: Esc, outside click */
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

  useEffect(() => () => clearTimer(), []);

  // stable identity: MobileNav's effect depends on it
  const closeMobile = useCallback(() => setMobileOpen(false), []);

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

  /* ---------- keyboard on the top level (RTL: ArrowLeft = next) ---------- */
  const onTopKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-top-item]"));
    const i = items.indexOf(e.currentTarget);
    const id = e.currentTarget.dataset.menuId;
    let next: number | null = null;
    if (e.key === "ArrowLeft") next = (i + 1) % items.length;
    else if (e.key === "ArrowRight") next = (i - 1 + items.length) % items.length;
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
      {/* Utility bar (scrolls away; the main bar is sticky) */}
      <div role="region" aria-label="تماس و شبکه‌های اجتماعی" className="bg-storm-800 text-[0.8rem] text-storm-100">
        <div className="mx-auto flex h-10 max-w-[1360px] items-center justify-between px-4 lg:px-6">
          <a href={`tel:${site.phone.tel}`} className="flex items-center gap-2 hover:text-brand-300">
            <Icon name="fa-phone" className="text-[0.7rem] text-brand-400" />
            <span>با ما تماس بگیرید</span>
            <span className="ltr font-bold">{site.phone.label}</span>
          </a>
          <ul className="flex items-center gap-1" aria-label="شبکه‌های اجتماعی">
            {site.social.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-8 place-items-center rounded-md text-storm-200 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon name={s.icon} brand={!s.solid} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Dims the page while a desktop panel is open */}
      <div
        aria-hidden="true"
        data-state={openId ? "open" : "closed"}
        className="nav-backdrop fixed inset-0 z-40 bg-storm-950/35"
        onClick={() => close()}
      />

      <header ref={headerRef} className="sticky top-0 z-50 border-b border-storm-100 bg-white">
        <div
          className="mx-auto flex h-[76px] max-w-[1360px] items-center gap-6 px-4 lg:px-6"
          onPointerEnter={onZoneEnter}
          onPointerLeave={onZoneLeave}
          onBlur={(e) => {
            if (openRef.current && !headerRef.current?.contains(e.relatedTarget as Node)) close();
          }}
        >
          <a
            href="/"
            className="flex h-12 shrink-0 items-center rounded-2xl rounded-es-[28px] bg-brand-500 px-5"
            aria-label="ماهان شبکه جنوب، صفحه اصلی"
          >
            <img src="/images/manetco-logo-white.png" alt="" width={120} height={32} className="h-8 w-auto" />
          </a>

          <nav aria-label="منوی اصلی" className="hidden h-full flex-1 xl:block">
            <ul className="flex h-full items-center gap-0.5">
              {menu.map((item) => {
                if (item.type === "link")
                  return (
                    <li key={item.id} className="h-full">
                      <a
                        href={item.href}
                        aria-current={item.href === "/" ? "page" : undefined}
                        data-top-item
                        onKeyDown={onTopKeyDown}
                        onPointerEnter={onPlainEnter}
                        className="nav-trigger flex h-full items-center px-3 text-[0.92rem] font-semibold text-storm-800 transition-colors hover:text-brand-700"
                      >
                        {item.label}
                      </a>
                    </li>
                  );

                if (item.type === "cta")
                  return (
                    <li key={item.id} className="ms-auto">
                      <a
                        href={item.href}
                        data-top-item
                        onKeyDown={onTopKeyDown}
                        onPointerEnter={onPlainEnter}
                        className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-500 px-5 text-[0.92rem] font-bold text-storm-900 shadow-[inset_0_-2px_0_rgb(0_0_0/0.08)] transition-colors hover:bg-brand-400"
                      >
                        <Icon name={item.icon} className="text-sm" />
                        {item.label}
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
                      className={`nav-trigger flex h-full items-center gap-1.5 px-3 text-[0.92rem] font-semibold transition-colors hover:text-brand-700 ${isOpen ? "text-brand-700" : "text-storm-800"}`}
                    >
                      {item.label}
                      <Icon name="fa-chevron-down" className="nav-chevron text-[0.6rem] opacity-60 transition-transform duration-200" />
                    </button>

                    {item.type === "mega" ? (
                      <MegaPanel item={item} open={isOpen} onNavigate={() => close()} />
                    ) : (
                      <div
                        id={`panel-${item.id}`}
                        data-state={isOpen ? "open" : "closed"}
                        className="nav-panel absolute start-0 top-full w-64 pt-2"
                      >
                        <ul className="rounded-2xl border border-storm-100 bg-white p-2 shadow-panel">
                          {item.items.map((l) => (
                            <li key={l.href}>
                              <a
                                href={l.href}
                                onClick={() => close()}
                                className="flex h-11 items-center gap-3 rounded-xl px-3 text-[0.9rem] text-storm-700 transition-colors hover:bg-storm-50 hover:text-storm-900"
                              >
                                <span className="grid size-8 place-items-center rounded-lg bg-brand-50 text-[0.8rem] text-brand-600">
                                  <Icon name={l.icon} />
                                </span>
                                {l.label}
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

          {/* < xl: compact CTA + menu button */}
          <div className="ms-auto flex items-center gap-2 xl:hidden">
            <a
              href="/consulting/"
              className="hidden h-11 items-center gap-2 rounded-xl bg-brand-500 px-4 text-sm font-bold text-storm-900 sm:inline-flex"
            >
              <Icon name="fa-comments" className="text-xs" />
              مشاوره تخصصی
            </a>
            <button
              type="button"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              onClick={() => setMobileOpen(true)}
              className="grid size-11 place-items-center rounded-xl border border-storm-200 text-lg text-storm-800 transition-colors hover:bg-storm-50"
            >
              <Icon name="fa-bars" label="باز کردن منو" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav open={mobileOpen} onClose={closeMobile} />
    </>
  );
}