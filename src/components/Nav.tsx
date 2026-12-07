import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { cn } from "../utils/cn";
import { MENUS, groupsOf, search, type L, type Menu, type Plate as PlateT } from "../data/menu";
import { Arrow, Chevron, CloseIcon, MenuIcon, SearchIcon, TicketIcon } from "./icons";
import { Logo } from "./Logo";
import { animateMenuItems, animateTabSwitch, animateSearchResults } from "../hooks/useAnime";

/* ================================================================
   ATOMS — Untitled UI style link rows
   ================================================================ */

/** Single link row — Untitled UI style: icon dot + title + description */
function Row({ l, animated = true }: { l: L; animated?: boolean }) {
  return (
    <li
      data-menu-item
      style={animated ? { opacity: 0, transform: "translateY(12px)" } : undefined}
    >
      <a
        href={l.h}
        className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-cream-deep"
      >
        {/* Icon dot — small accent circle like Untitled UI */}
        <span className="mt-1.5 flex h-5 w-5 shrink-0 items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-taupe/50 transition-colors duration-200 group-hover:bg-gold" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[13.5px] font-semibold leading-snug text-espresso">{l.t}</span>
          {l.d && <span className="mt-0.5 block text-[12px] leading-relaxed text-mute">{l.d}</span>}
        </span>
        <Arrow className="mt-1 h-3.5 w-3.5 shrink-0 translate-x-1 text-taupe opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:text-espresso group-hover:opacity-100" />
      </a>
    </li>
  );
}

/** Column section header */
function ColHead({ title, num }: { title?: string; num: number }) {
  if (!title) return null;
  return (
    <div className="mb-1.5 flex items-center gap-2.5 px-3 pt-1">
      <span className="num text-[10px] text-gold">{String(num).padStart(2, "0")}</span>
      <span className="text-[11.5px] font-bold tracking-tight text-espresso/70">{title}</span>
    </div>
  );
}

/* ================================================================
   SIDEBAR PLATE — Featured card (right column)
   Untitled UI style: image + testimonial/CTA sidebar
   ================================================================ */

function SidebarPlate({ p }: { p: PlateT }) {
  return (
    <a
      href={p.href}
      data-menu-item
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-espresso text-cream"
      style={{ opacity: 0, transform: "translateY(12px)" }}
    >
      {/* Image area */}
      <div className="relative h-32 shrink-0 overflow-hidden">
        <img
          src={p.img}
          alt=""
          className="h-full w-full object-cover opacity-75 saturate-[0.7] transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, #241810, rgba(36,24,16,0.4) 50%, rgba(36,24,16,0.1))",
          }}
        />
        <span className="mono-label absolute bottom-2.5 start-4 text-[8.5px] text-cream/40">{p.caption}</span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <span className="mono-label text-[9px] text-gold/50">{p.eyebrow}</span>
        <h4 className="mt-2 text-[14.5px] font-bold leading-[1.65]">{p.title}</h4>
        <p className="mt-1.5 text-[11.5px] leading-[1.85] text-cream/50">{p.body}</p>

        {/* CTA row */}
        <div className="mt-auto flex items-center gap-2 pt-5">
          <span className="inline-flex items-center gap-2 rounded-full bg-gold px-4 py-2 text-[11.5px] font-bold text-espresso transition-all duration-200 group-hover:shadow-[0_4px_16px_rgba(255,222,33,0.2)]">
            {p.cta}
            <Arrow className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" />
          </span>
        </div>
      </div>
    </a>
  );
}

/* ================================================================
   PANEL HEAD — Shared header for all mega panels
   ================================================================ */

function PanelHead({ menu }: { menu: Menu }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-taupe-light/50 px-6 pb-4 pt-5">
      <div className="min-w-0">
        <span className="mono-label text-taupe">{menu.en}</span>
        <h2 className="mt-1.5 text-[18px] font-extrabold leading-tight tracking-[-0.03em] text-espresso lg:text-[20px]">
          {menu.label}
        </h2>
      </div>
      <a
        href={`/${menu.id}`}
        className="group/all inline-flex shrink-0 items-center gap-2 text-[12px] font-semibold text-mute transition-colors hover:text-espresso"
      >
        مشاهده همه
        <Arrow className="h-3 w-3 text-taupe transition-transform duration-200 group-hover/all:-translate-x-1" />
      </a>
    </div>
  );
}

/* ================================================================
   PANEL SHELL — The floating dropdown container
   anime.js v4 drives child item stagger; framer-motion drives shell
   ================================================================ */

function PanelShell({ children, reduce }: { children: ReactNode; reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // After shell mounts, animate all [data-menu-item] children via anime.js v4
    const timer = setTimeout(() => animateMenuItems(ref.current), 40);
    return () => clearTimeout(timer);
  }, [children]);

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
        className="mx-auto max-h-[calc(100dvh-130px)] max-w-[1200px] overflow-y-auto overflow-x-hidden rounded-2xl border border-taupe-light/50 bg-panel shadow-[0_20px_60px_-15px_rgba(36,24,16,0.18),0_8px_24px_-10px_rgba(36,24,16,0.1)]"
      >
        {children}
      </div>
    </motion.div>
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

  useEffect(() => {
    animateTabSwitch(contentRef.current);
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
          className="shrink-0 border-b border-taupe-light/50 lg:w-[220px] lg:border-b-0 lg:border-e lg:border-taupe-light/50 xl:w-[240px]"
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
                    "relative shrink-0 rounded-xl px-3 py-2.5 text-start transition-all duration-150 lg:w-full",
                    active
                      ? "bg-cream-deep shadow-[0_1px_3px_rgba(36,24,16,0.06)]"
                      : "hover:bg-cream-deep/60",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId={`rail-${menu.id}`}
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      className="absolute inset-y-2 start-0 w-[2.5px] rounded-full bg-gold"
                    />
                  )}
                  <span className="flex items-center gap-2.5">
                    <span className={cn("num text-[10px]", active ? "text-gold" : "text-taupe")}>{t.num}</span>
                    <span className="whitespace-nowrap text-[13px] font-semibold text-espresso lg:whitespace-normal">{t.label}</span>
                  </span>
                  <span className="mono-label mt-0.5 hidden ps-[22px] text-[8.5px] text-taupe lg:block">{t.note}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MIDDLE: Content columns */}
        <div ref={contentRef} className="min-w-0 flex-1 p-5 lg:p-6">
          <div key={tab.id}>
            <div className="mono-label text-taupe">{tab.note}</div>
            <h3 className="mt-1.5 text-[16px] font-bold leading-snug tracking-[-0.02em] text-espresso lg:text-[17px]">
              {tab.heading}
            </h3>
            <p className="mt-1 max-w-[56ch] text-[12px] leading-relaxed text-mute">{tab.body}</p>

            <div className={cn("mt-4 grid gap-x-8 gap-y-5", tab.cols.length > 1 && "xl:grid-cols-2")}>
              {tab.cols.map((c, ci) => (
                <div key={ci}>
                  <ColHead title={c.title} num={ci + 1} />
                  <ul>
                    {c.links.map((l, li) => (
                      <Row key={l.t + li} l={l} />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Sidebar plate */}
        <div className="shrink-0 border-t border-taupe-light/50 p-3 lg:w-[280px] lg:border-t-0 lg:border-s lg:border-taupe-light/50 xl:w-[300px]">
          <SidebarPlate p={tab.plate} />
        </div>
      </div>

      {/* Footer row: brands or quick links */}
      {(menu.brands || menu.footer) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-taupe-light/50 px-6 py-3.5">
          {menu.brands && (
            <>
              <span className="mono-label text-[9px] text-taupe">Vendors</span>
              {menu.brands.map((b) => (
                <a
                  key={b}
                  href={`/brands/${b.toLowerCase()}`}
                  className="num rounded-full border border-taupe-light px-3 py-1 text-[10.5px] text-espresso transition-colors hover:border-gold hover:bg-gold/5"
                >
                  {b}
                </a>
              ))}
            </>
          )}
          {menu.footer?.map((f) => (
            <a key={f.t} href={f.h} className="group/f inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-mute transition-colors hover:text-espresso">
              {f.t}
              <Arrow className="h-2.5 w-2.5 text-taupe transition-transform group-hover/f:-translate-x-1" />
            </a>
          ))}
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
  return (
    <>
      <PanelHead menu={menu} />

      <div className="flex flex-col lg:flex-row">
        {/* Link columns */}
        <div className={cn(
          "grid flex-1 gap-x-6 gap-y-5 p-5 lg:p-6",
          cols.length > 3 ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4" : "grid-cols-1 sm:grid-cols-2",
        )}>
          {cols.map((c, ci) => (
            <div key={ci}>
              <ColHead title={c.title} num={ci + 1} />
              <ul>
                {c.links.map((l, li) => (
                  <Row key={l.t + li} l={l} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Sidebar plate */}
        {menu.plate && (
          <div className="shrink-0 border-t border-taupe-light/50 p-3 lg:w-[280px] lg:border-t-0 lg:border-s lg:border-taupe-light/50 xl:w-[300px]">
            <SidebarPlate p={menu.plate} />
          </div>
        )}
      </div>

      {/* Path chips */}
      {menu.paths && (
        <div className="flex flex-wrap gap-x-10 gap-y-4 border-t border-taupe-light/50 px-6 py-4">
          {menu.paths.map((p) => (
            <div key={p.label} className="flex items-center gap-2.5">
              <span className="text-[11px] font-semibold text-mute">{p.label}</span>
              {p.items.map((x) => (
                <a
                  key={x}
                  href={`/${menu.id}`}
                  className="rounded-full border border-taupe-light px-3 py-1 text-[11px] text-espresso transition-colors hover:border-gold hover:bg-gold/5"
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
          <ul ref={resultsRef} className="grid gap-0.5 sm:grid-cols-2 sm:gap-x-6">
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
        {/* ── Utility strip ── */}
        <div className="h-8 bg-chocolate text-cream/50 lg:h-9">
          <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-5 px-4 lg:px-6">
            <div className="flex items-center gap-5 text-[11px]">
              <a href="/support/tickets" className="inline-flex items-center gap-1.5 transition-colors hover:text-cream">
                <TicketIcon className="h-3.5 w-3.5" />
                ثبت تیکت
              </a>
              <a href="/support/warranty" className="hidden transition-colors hover:text-cream sm:inline">استعلام گارانتی</a>
              <a href="/downloads" className="hidden transition-colors hover:text-cream md:inline">مرکز دانلود</a>
            </div>
            <a href="tel:02178374" className="num text-[11px] tracking-wider text-cream/70 transition-colors hover:text-gold">
              021 - 78374
            </a>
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
              <ul className="mt-3">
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
                          <ul>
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
            <a href="tel:02178374" className="num mt-2 block text-center text-[11.5px] text-taupe">021 - 78374</a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
