import { useEffect, useRef, useState, type PointerEvent as RPointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../utils/cn";
import { MENUS, groupsOf, search, type L, type Menu, type Plate as PlateT } from "../data/menu";
import { Arrow, Chevron, CloseIcon, CompareIcon, InstagramIcon, LinkedInIcon, MenuIcon, SearchIcon, TelegramIcon, UserIcon, WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";
import { animateMenuItems, animateTabSwitch, animateSearchResults } from "../hooks/useAnime";

/* ================================================================
   ATOMS — editorial index rows
   ================================================================ */

type Preview = { l: L; n: number } | null;
const pad = (n: number) => String(n).padStart(2, "0");

/** Text that rolls up to a duplicate of itself on hover */
function Roll({ text }: { text: string }) {
  return (
    <span className="mm-roll" data-text={text}>
      <span>{text}</span>
    </span>
  );
}

/** Single link row: index number, rolling title, description, arrow */
function Row({
  l,
  n,
  animated = true,
  onHover,
  showEn = false,
}: {
  l: L;
  n?: number;
  animated?: boolean;
  onHover?: (p: Preview) => void;
  /** Desktop panels only: reveal the English title on hover/focus */
  showEn?: boolean;
}) {
  const show = () => onHover?.({ l, n: n ?? 0 });
  return (
    <li
      data-menu-item
      style={animated ? { opacity: 0, transform: "translateY(12px)" } : undefined}
    >
      <a href={l.h} className="mm-link" onPointerEnter={show} onFocus={show}>
        {n !== undefined && <span className="mm-link__num num">{pad(n)}</span>}
        <span className="mm-link__text">
          <span className="mm-link__title">
            <Roll text={l.t} />
          </span>
          {l.d && <span className="mm-link__desc">{l.d}</span>}
          {showEn && l.en && (
            // Revealed on hover/focus in the row's own padding, so nothing moves; hidden from screen readers to avoid reading every item twice.
            <span className="mm-en mm-en--row" dir="ltr" aria-hidden="true">{l.en}</span>
          )}
        </span>
        <Arrow className="mm-link__arrow" />
      </a>
    </li>
  );
}

/** Column section header */
function ColHead({ title, en, num, count }: { title?: string; en?: string; num: number; count: number }) {
  if (!title) return null;
  return (
    <div className="mm-colhead">
      <span className="num">{pad(num)}</span>
      <span className="mm-colhead__title">
        {title}
        {en && (
          <span className="mm-en" dir="ltr" aria-hidden="true">{en}</span>
        )}
      </span>
      <span className="mm-colhead__count num">({pad(count)})</span>
    </div>
  );
}

/* ================================================================
   FEATURED PLATE — one scooped corner; doubles as a live preview
   of whichever link is hovered
   ================================================================ */

function SidebarPlate({ p, preview }: { p: PlateT; preview?: Preview }) {
  return (
    <a
      href={preview ? preview.l.h : p.href}
      data-menu-item
      data-preview={preview ? "" : undefined}
      className="mm-plate group"
      style={{ opacity: 0, transform: "translateY(12px)" }}
    >
      {/* Arrow tucked into the scooped corner */}
      <span className="mm-plate__badge" aria-hidden>
        <Arrow className="h-4 w-4" />
      </span>

      <div className="mm-plate__body">
        <div className="mm-plate__media">
          <img src={p.img} alt="" />
          <span className="mono-label">{p.caption}</span>
        </div>

        {preview ? (
          <div key={preview.l.h + preview.n} className="mm-plate__content mm-swap">
            <span className="mono-label mm-plate__eyebrow">
              Preview · {pad(preview.n)}
            </span>
            <h4 className="mm-plate__big">{preview.l.t}</h4>
            {preview.l.d && <p>{preview.l.d}</p>}
            <span className="mm-plate__cta">
              مشاهده جزئیات
              <Arrow className="h-3 w-3" />
            </span>
          </div>
        ) : (
          <div key="default" className="mm-plate__content mm-swap">
            <span className="mono-label mm-plate__eyebrow">{p.eyebrow}</span>
            <h4>{p.title}</h4>
            <p>{p.body}</p>
            <span className="mm-plate__cta">
              {p.cta}
              <Arrow className="h-3 w-3" />
            </span>
          </div>
        )}
      </div>
    </a>
  );
}

/* ================================================================
   PANEL HEAD — display title + blurb
   ================================================================ */

function PanelHead({ menu }: { menu: Menu }) {
  const n = MENUS.findIndex((m) => m.id === menu.id) + 1;
  return (
    <div className="mm-head">
      <div className="mm-head__title">
        <span className="mono-label text-taupe">
          <span className="text-espresso">{pad(n)}</span> — {menu.en}
        </span>
        <h2>{menu.label}</h2>
      </div>
      <p className="mm-head__blurb">{menu.blurb}</p>
      <a href={`/${menu.id}`} className="mm-all">
        مشاهده همه
        <Arrow className="h-3 w-3" />
      </a>
    </div>
  );
}

/* ================================================================
   PANEL SHELL — floating container with a cursor-follow spotlight
   anime.js v4 drives child item stagger; framer-motion drives shell
   ================================================================ */

function PanelShell({ children, reduce }: { children: ReactNode; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // After shell mounts, animate all [data-menu-item] children via anime.js v4
    const timer = setTimeout(() => animateMenuItems(ref.current), 40);
    return () => clearTimeout(timer);
  }, [children]);

  const onMove = (e: RPointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top + el.scrollTop}px`);
  };

  return (
    <motion.div
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduce ? { opacity: 1 } : { opacity: 0, y: -6, transition: { duration: 0.1 } }}
      transition={
        reduce
          ? { duration: 0 }
          : { type: "spring", stiffness: 380, damping: 36, mass: 0.75 }
      }
      className="absolute inset-x-0 top-full z-30 px-3 pt-2 lg:px-5"
    >
      <div
        ref={ref}
        onPointerMove={onMove}
        className="mm-shell mx-auto max-h-[calc(100dvh-130px)] max-w-[1200px] overflow-y-auto overflow-x-hidden"
      >
        {children}
      </div>
    </motion.div>
  );
}

/** Vendor marquee — duplicated track, pauses on hover */
function Marquee({ items }: { items: string[] }) {
  const track = [...items, ...items];
  return (
    <div className="mm-marquee" dir="ltr">
      <div className="mm-marquee__track">
        {track.map((b, i) => (
          <a
            key={b + i}
            href={`/brands/${b.toLowerCase()}`}
            aria-hidden={i >= items.length || undefined}
            tabIndex={i >= items.length ? -1 : undefined}
          >
            {b}
            <span aria-hidden>✦</span>
          </a>
        ))}
      </div>
    </div>
  );
}

/* ================================================================
   INDEX PANEL — Products / Academy / About
   Untitled UI: left rail tabs → middle content columns → right sidebar plate
   ================================================================ */

function IndexPanel({ menu, idx, setIdx }: { menu: Menu; idx: number; setIdx: (i: number) => void }) {
  const tabs = menu.tabs ?? [];
  const tab = tabs[Math.min(idx, tabs.length - 1)];
  const contentRef = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<Preview>(null);

  useEffect(() => {
    animateTabSwitch(contentRef.current);
    setPreview(null);
  }, [idx]);

  if (!tab) return null;

  return (
    <>
      <PanelHead menu={menu} />

      <div className="flex flex-col lg:flex-row">
        {/* LEFT: Tab rail — Untitled UI vertical tabs */}
        <div
          role="tablist"
          aria-label={menu.label}
          className="mm-rail shrink-0 border-b border-taupe-light/50 lg:w-[220px] lg:border-b-0 lg:border-e lg:border-taupe-light/50 xl:w-[240px]"
        >
          <div className="hide-scrollbar flex gap-0.5 overflow-x-auto p-2 lg:flex-col lg:p-3">
            {tabs.map((t, i) => {
              const active = i === (idx < tabs.length ? idx : 0);
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIdx(i)}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse") setIdx(i);
                  }}
                  className={cn(
                    "mm-tab relative shrink-0 px-3 py-2.5 text-start lg:w-full",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`rail-${menu.id}`}
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="absolute inset-y-3 start-0 w-[2px] rounded-full bg-espresso"
                    />
                  )}
                  <span className="flex items-center gap-2.5">
                    <span className={cn("num text-[10px]", active ? "text-espresso" : "text-taupe")}>{t.num}</span>
                    <span className={cn("whitespace-nowrap text-[13px] font-semibold transition-colors lg:whitespace-normal", active ? "text-espresso" : "text-mute")}>{t.label}</span>
                  </span>
                  <span className="mono-label mt-0.5 hidden ps-[22px] text-[8.5px] text-taupe lg:block">{t.note}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MIDDLE: Content columns */}
        <div
          ref={contentRef}
          className="mm-content min-w-0 flex-1 p-6 lg:p-8"
          onPointerLeave={() => setPreview(null)}
        >
          <div key={tab.id}>
            <div className="mono-label text-taupe">{tab.note}</div>
            <h3 className="mt-2 text-[19px] font-extrabold leading-snug tracking-[-0.025em] text-espresso">
              {tab.heading}
            </h3>
            <p className="mt-1 max-w-[56ch] text-[12px] leading-relaxed text-mute">{tab.body}</p>

            <div className={cn("mt-6 grid gap-x-10 gap-y-7", tab.cols.length > 1 && "xl:grid-cols-2")}>
              {tab.cols.map((c, ci) => (
                <div key={ci}>
                  <ColHead title={c.title} en={c.en} num={ci + 1} count={c.links.length} />
                  <ul className="mm-list">
                    {c.links.map((l, li) => (
                      <Row key={l.t + li} l={l} n={li + 1} onHover={setPreview} showEn />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Sidebar plate */}
        <div className="shrink-0 border-t border-taupe-light/50 p-3 lg:w-[280px] lg:border-t-0 lg:border-s lg:border-taupe-light/50 xl:w-[300px]">
          <SidebarPlate p={tab.plate} preview={preview} />
        </div>
      </div>

      {/* Footer: vendor marquee + quick links */}
      {(menu.brands || menu.footer) && (
        <div className="mm-foot">
          {menu.brands && (
            <>
              <span className="mono-label text-[9px] text-taupe">Vendors</span>
              <Marquee items={menu.brands} />
            </>
          )}
          {menu.footer && (
            <div className="mm-foot__links">
              {menu.footer.map((f) => (
                <a key={f.t} href={f.h} className="mm-all">
                  {f.t}
                  <Arrow className="h-2.5 w-2.5" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}

/* ================================================================
   GRID PANEL — Solutions / Services
   Untitled UI: multi-column link grid + sidebar
   ================================================================ */

function GridPanel({ menu }: { menu: Menu }) {
  const cols = menu.cols ?? [];
  const [preview, setPreview] = useState<Preview>(null);
  return (
    <>
      <PanelHead menu={menu} />

      <div className="flex flex-col lg:flex-row">
        {/* Link columns */}
        <div
          onPointerLeave={() => setPreview(null)}
          className={cn(
          "grid flex-1 gap-x-8 gap-y-7 p-6 lg:p-8",
          cols.length > 3 ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4" : "grid-cols-1 sm:grid-cols-2",
        )}>
          {cols.map((c, ci) => (
            <div key={ci}>
              <ColHead title={c.title} en={c.en} num={ci + 1} count={c.links.length} />
              <ul className="mm-list">
                {c.links.map((l, li) => (
                  <Row key={l.t + li} l={l} n={li + 1} onHover={setPreview} showEn />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Sidebar plate */}
        {menu.plate && (
          <div className="shrink-0 border-t border-taupe-light/50 p-3 lg:w-[280px] lg:border-t-0 lg:border-s lg:border-taupe-light/50 xl:w-[300px]">
            <SidebarPlate p={menu.plate} preview={preview} />
          </div>
        )}
      </div>

      {/* Path chips */}
      {menu.paths && (
        <div className="mm-foot mm-foot--paths">
          {menu.paths.map((p) => (
            <div key={p.label} className="flex items-center gap-2.5">
              <span className="text-[11px] font-semibold text-mute">{p.label}</span>
              {p.items.map((x) => (
                <a
                  key={x}
                  href={`/${menu.id}`}
                  className="mm-chip px-3 py-1 text-[11px] text-espresso"
                >
                  {x}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </>
  );
}

/* ================================================================
   SEARCH PANEL
   ================================================================ */

function SearchPanel() {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, []);

  const results = search(q);

  useEffect(() => {
    if (results.length) {
      animateSearchResults(resultsRef.current);
    }
  }, [results.length, q]);

  return (
    <div className="p-6">
      <div className="mono-label text-taupe">Search</div>
      <div className="mt-3 flex items-center gap-3 rounded-xl border border-taupe-light bg-cream px-4 py-3 transition-colors focus-within:border-gold/60">
        <SearchIcon className="h-4 w-4 shrink-0 text-taupe" />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          type="search"
          placeholder="نام محصول، برند یا راهکار را جست‌وجو کنید…"
          className="w-full bg-transparent text-[14px] text-espresso outline-none placeholder:text-taupe"
        />
        <kbd className="mono-label hidden shrink-0 rounded border border-taupe-light bg-cream-deep px-1.5 py-0.5 text-[9px] text-taupe sm:block">ESC</kbd>
      </div>

      <div className="mt-4 min-h-[80px]">
        {!q.trim() && (
          <p className="text-[12.5px] leading-relaxed text-mute">
            جست‌وجو در {MENUS.length} بخش سایت — از فایروال‌های Fortinet تا پایگاه دانش آکادمی.
          </p>
        )}
        {q.trim() && results.length === 0 && (
          <p className="text-[12.5px] text-mute">نتیجه‌ای برای «{q}» پیدا نشد.</p>
        )}
        {results.length > 0 && (
          <ul ref={resultsRef} className="mm-list">
            {results.map((r, i) => (
              <Row key={r.h + i} l={r} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   MAIN HEADER
   ================================================================ */

/* ================================================================
   SOCIAL + MESSENGER LINKS — order set by the client.
   Bale, Eitaa, Rubika and Aparat have no icon set: shown as their name.
   ================================================================ */

type Social = { name: string; href: string; Icon?: (p: { className?: string }) => ReactNode };
export const SOCIALS: Social[] = [
  { name: "WhatsApp", href: "#", Icon: WhatsAppIcon },
  { name: "Telegram", href: "https://t.me/manetco_ir", Icon: TelegramIcon },
  { name: "بله", href: "#" },
  { name: "ایتا", href: "#" },
  { name: "روبیکا", href: "#" },
  { name: "Instagram", href: "https://instagram.com/manetco.ir", Icon: InstagramIcon },
  { name: "LinkedIn", href: "https://linkedin.com/company/manetco/", Icon: LinkedInIcon },
  { name: "آپارات", href: "https://aparat.com/manetco" },
];

function SocialLinks({ className, linkClassName = "text-cream/55 hover:text-gold" }: { className?: string; linkClassName?: string }) {
  return (
    <ul className={cn("items-center gap-3", className)} aria-label="شبکه‌های اجتماعی و پیام‌رسان‌ها">
      {SOCIALS.map(({ name, href, Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={name}>
            <a
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={Icon ? name : undefined}
              title={name}
              className={cn("inline-flex items-center text-[10.5px] transition-colors", linkClassName)}
            >
              {Icon ? <Icon className="h-3.5 w-3.5" /> : name}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export default function Nav() {
  const reduce = !!useReducedMotion();
  const [open, setOpen] = useState<string | null>(null);
  const [tabIdx, setTabIdx] = useState<Record<string, number>>({});
  const [scrolled, setScrolled] = useState(true);
  const [drawer, setDrawer] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(null); setDrawer(false); }
    };
    const onResize = () => {
      if (window.innerWidth < 1024) setOpen(null);
      if (window.innerWidth >= 1024) setDrawer(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("resize", onResize); };
  }, []);

  useEffect(() => {
    if (!drawer) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [drawer]);

  const menu = MENUS.find((m) => m.id === open && !m.href) ?? null;
  const solid = scrolled || !!open || drawer;

  const hoverOpen = (id: string) => {
    if (timer.current) window.clearTimeout(timer.current);
    setOpen(id);
  };
  const hoverClose = () => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(null), 180);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {/* ── Utility strip (follows the designer's Figma header) ── */}
        <div className="h-8 bg-chocolate text-cream/60 lg:h-9">
          <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-5 px-4 lg:px-6">
            <div className="flex items-center gap-5 text-[11px]">
              <a href="/portal/" className="inline-flex items-center gap-1.5 transition-colors hover:text-cream">
                <UserIcon className="h-3.5 w-3.5" />
                پرتال مشتری
              </a>
              <a href="/compare/" className="hidden items-center gap-1.5 transition-colors hover:text-cream sm:inline-flex">
                <CompareIcon className="h-3.5 w-3.5" />
                مقایسه محصولات
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a href="tel:02178374" dir="ltr" className="text-[11.5px] font-medium tracking-wide text-cream/80 transition-colors hover:text-gold">
                ۰۲۱-۷۸۳۷۴
              </a>
              <span aria-hidden="true" className="hidden h-3 w-px bg-cream/15 lg:block" />
              <SocialLinks className="hidden lg:flex" />
            </div>
          </div>
        </div>

        {/* ── Nav bar ── */}
        <div
          className={cn(
            "relative border-b transition-all duration-300",
            solid
              ? "border-taupe-light/60 bg-cream/95 backdrop-blur-md"
              : "border-cream/8 bg-transparent",
          )}
          onPointerLeave={(e) => { if (e.pointerType === "mouse") hoverClose(); }}
        >
          <div
            className={cn(
              "mx-auto grid h-14 max-w-[1200px] grid-cols-[1fr_auto] items-center gap-4 px-4 lg:h-16 lg:grid-cols-[auto_1fr_auto] lg:gap-6 lg:px-6",
              solid ? "text-espresso" : "text-cream",
            )}
          >
            {/* Logo */}
            <a href="/" className="flex shrink-0 items-center gap-2" aria-label="ماهان شبکه جنوب">
              <Logo className="h-6 w-auto lg:h-7" variant={solid ? "dark" : "light"} />
            </a>

            {/* Desktop nav links */}
            <nav aria-label="منوی اصلی" className="hidden lg:block">
              <ul className="flex items-center justify-center gap-0.5">
                {MENUS.map((m) => {
                  const active = open === m.id;
                  const label = (
                    <>
                      {m.label}
                      {!m.href && (
                        <Chevron className={cn("h-3 w-3 opacity-40 transition-transform duration-200", active && "rotate-180 opacity-80")} />
                      )}
                    </>
                  );
                  return (
                    <li key={m.id} className="relative">
                      {m.href ? (
                        <a href={m.href} className="relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold transition-opacity hover:opacity-70">
                          {label}
                        </a>
                      ) : (
                        <button
                          type="button"
                          aria-expanded={active}
                          onClick={() => setOpen(active ? null : m.id)}
                          onPointerEnter={(e) => { if (e.pointerType === "mouse") hoverOpen(m.id); }}
                          className={cn(
                            "relative flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-semibold transition-all duration-200",
                            active ? "opacity-100" : "hover:opacity-70",
                          )}
                        >
                          {label}
                          {active && (
                            <motion.span
                              layoutId="nav-pill"
                              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 500, damping: 40 }}
                              className="absolute inset-x-1 -bottom-[9px] h-[2px] rounded-full bg-gold"
                            />
                          )}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Right actions */}
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="جست‌وجو"
                aria-expanded={open === "search"}
                onClick={() => setOpen(open === "search" ? null : "search")}
                className={cn(
                  "grid h-9 w-9 place-items-center rounded-full border transition-colors",
                  open === "search"
                    ? "border-taupe-light bg-cream-deep text-espresso"
                    : solid
                      ? "border-taupe-light text-espresso hover:bg-cream-deep"
                      : "border-cream/20 text-cream hover:bg-cream/10",
                )}
              >
                <SearchIcon className="h-4 w-4" />
              </button>

              <a
                href="/contact"
                className={cn(
                  "hidden rounded-full px-4.5 py-2 text-[12px] font-bold transition-all duration-200 sm:inline-flex",
                  solid
                    ? "bg-espresso text-cream hover:bg-chocolate"
                    : "bg-gold text-espresso hover:shadow-[0_4px_16px_rgba(255,222,33,0.2)]",
                )}
              >
                درخواست مشاوره
              </a>

              <button
                type="button"
                aria-label={drawer ? "بستن منو" : "باز کردن منو"}
                aria-expanded={drawer}
                onClick={() => setDrawer((v) => !v)}
                className={cn(
                  "grid h-9 w-9 place-items-center rounded-full border lg:hidden",
                  solid ? "border-taupe-light text-espresso" : "border-cream/20 text-cream",
                )}
              >
                {drawer ? <CloseIcon className="h-4 w-4" /> : <MenuIcon className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* ── Mega panels ── */}
          <AnimatePresence initial={false}>
            {open && (
              <div id={`panel-${open}`} key={open}>
                <PanelShell reduce={reduce}>
                  {open === "search" ? (
                    <SearchPanel />
                  ) : menu?.kind === "index" ? (
                    <IndexPanel
                      menu={menu}
                      idx={tabIdx[menu.id] ?? 0}
                      setIdx={(i) => setTabIdx((s) => ({ ...s, [menu.id]: i }))}
                    />
                  ) : menu ? (
                    <GridPanel menu={menu} />
                  ) : null}
                </PanelShell>
              </div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Scrim */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.2 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-40 bg-espresso/25 backdrop-blur-[2px]"
            aria-hidden
          />
        )}
      </AnimatePresence>

      <MobileDrawer open={drawer} onClose={() => setDrawer(false)} reduce={reduce} />
    </>
  );
}

/* ================================================================
   MOBILE DRAWER
   ================================================================ */

function MobileDrawer({ open, onClose, reduce }: { open: boolean; onClose: () => void; reduce: boolean }) {
  const [q, setQ] = useState("");
  const results = search(q);

  useEffect(() => { if (open) setQ(""); }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="منوی اصلی"
          initial={reduce ? { opacity: 1 } : { x: "100%" }}
          animate={reduce ? { opacity: 1 } : { x: 0 }}
          exit={reduce ? { opacity: 1 } : { x: "100%" }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 340, damping: 36, mass: 0.9 }}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-cream lg:hidden"
        >
          {/* Head */}
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-taupe-light/50 bg-cream/95 px-4 py-3 backdrop-blur-md">
            <a href="/" className="flex items-center gap-2 text-espresso" onClick={onClose}>
              <Logo className="h-5 w-auto" variant="dark" />
            </a>
            <button onClick={onClose} className="grid h-9 w-9 place-items-center rounded-full border border-taupe-light text-espresso" aria-label="بستن منو">
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="px-4 pt-5">
            <div className="mono-label text-taupe">Navigate</div>
            <h2 className="mt-1.5 text-[22px] font-extrabold leading-tight tracking-[-0.04em] text-espresso">
              چطور می‌توانیم کمک کنیم؟
            </h2>

            <div className="mt-4 flex items-center gap-3 rounded-xl border border-taupe-light bg-panel px-4 py-2.5">
              <SearchIcon className="h-4 w-4 shrink-0 text-taupe" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                type="search"
                placeholder="جست‌وجو…"
                className="w-full bg-transparent text-[13px] text-espresso outline-none placeholder:text-taupe"
              />
            </div>

            {q.trim() && (
              <ul className="mm-list mt-3">
                {results.map((r, i) => (
                  <Row key={r.h + i} l={r} animated={false} />
                ))}
                {results.length === 0 && <li className="py-4 text-[12px] text-mute">نتیجه‌ای پیدا نشد.</li>}
              </ul>
            )}
          </div>

          <div className="px-4 pb-8 pt-5">
            {!q.trim() &&
              MENUS.map((m) => {
                const groups = groupsOf(m);
                if (!groups.length && m.href) {
                  return (
                    <a
                      key={m.id}
                      href={m.href}
                      className="mb-2 flex items-center justify-between rounded-xl border border-taupe-light/60 bg-panel px-4 py-3.5 text-[13.5px] font-bold text-espresso"
                    >
                      {m.label}
                      <Arrow className="h-3.5 w-3.5 text-taupe" />
                    </a>
                  );
                }
                return (
                  <details key={m.id} className="group mb-2 overflow-hidden rounded-xl border border-taupe-light/60 bg-panel">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-[13.5px] font-bold text-espresso">
                      <span className="flex items-center gap-2.5">
                        <span className="num text-[10px] text-taupe">
                          {String(MENUS.findIndex((x) => x.id === m.id) + 1).padStart(2, "0")}
                        </span>
                        {m.label}
                      </span>
                      <Chevron className="h-3.5 w-3.5 text-taupe transition-transform duration-200 group-open:rotate-180" />
                    </summary>
                    <div className="border-t border-taupe-light/50 px-3 pb-3 pt-1">
                      {groups.map((g, gi) => (
                        <div key={gi} className="mt-2">
                          {g.title && <div className="mb-1 px-3 text-[10.5px] font-semibold text-taupe">{g.title}</div>}
                          <ul className="mm-list">
                            {g.links.map((l, li) => (
                              <Row key={l.t + li} l={l} animated={false} />
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </details>
                );
              })}
          </div>

          {/* Bottom dock */}
          <div className="mt-auto border-t border-taupe-light/50 bg-panel px-4 pb-[calc(14px+env(safe-area-inset-bottom))] pt-3.5">
            <a
              href="/contact"
              className="flex items-center justify-center gap-2 rounded-full bg-espresso px-5 py-3 text-[13px] font-bold text-cream"
            >
              درخواست مشاوره
              <Arrow className="h-3.5 w-3.5" />
            </a>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {[
                { t: "تیکت", h: "/support/tickets" },
                { t: "گارانتی", h: "/support/warranty" },
                { t: "دانلود", h: "/downloads" },
              ].map((x) => (
                <a key={x.h} href={x.h} className="rounded-lg border border-taupe-light py-2 text-center text-[11px] font-semibold text-espresso">
                  {x.t}
                </a>
              ))}
            </div>
            <a href="tel:02178374" dir="ltr" className="mt-2 block text-center text-[11.5px] text-taupe">۰۲۱-۷۸۳۷۴</a>
            <SocialLinks className="mt-2.5 flex justify-center gap-4" linkClassName="text-mute hover:text-espresso" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
