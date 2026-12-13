# Review: Manetco mega menu + sliders

One review pass over the finished implementation: UX (against the mega-menu references), accessibility,
code quality and fidelity to the sheet. Everything under **Fixed** was found in this pass and fixed before the push.

## 1. How it was checked

| Check | Result |
|---|---|
| `tsc --noEmit` (strict) + `vite build` | clean |
| axe-core 4.10 (WCAG 2.0/2.1/2.2 A+AA + best practices): page, each of the 7 panels open, mobile drawer open | **0 violations** |
| Keyboard: Tab/Shift+Tab, ←/→ between top items (RTL), ↓ into panel, Esc closes + returns focus | pass |
| Hover intent (real mouse events): 140 ms open delay, instant switch between triggers, stays open inside the panel, closes 300 ms after leaving | pass (3/3 runs) |
| Mobile 390 px: no horizontal overflow, drawer focus moves in, scroll lock, Esc returns focus, nested accordions | pass |
| Hero autoplay advances; pauses on hover / keyboard focus / hidden tab / pause button | pass |
| Broken asset requests (4xx) | none |
| Fonts loaded | IRANSansX 400–800, FA Solid, FA Brands |

## 2. Findings in this pass

| # | Severity | Finding | Fixed |
|---|---|---|---|
| 1 | High | «خدمات تخصصی» panel is about 710 px tall and would be clipped on 768 px laptop screens | Panels cap at `100dvh − 80px` and scroll inside |
| 2 | High | Inactive slide numbers at 4.16:1 contrast (AA needs 4.5) | Use the `muted` token (6.1:1) |
| 3 | Medium | Warranty serial field showed `FGT۶۰F` (FaNum font renders Latin digits as Persian) | Serial input uses a monospace stack with Latin digits |
| 4 | Medium | Hero progress tabs were about 19 px tall: too small to tap | `min-h-11` (44 px) |
| 5 | Medium | `MobileNav` effect re-ran on every header render (inline `onClose`), so focus could jump | `useCallback` for a stable handler |
| 6 | Low | English eyebrows inside RTL headings were pushed to the left edge | `inline-block` instead of `block` |
| 7 | Low | `role="group"` on `<article>`, `<aside>` nested in a landmark, top bar outside landmarks | Corrected roles; top bar is a labelled region |
| 8 | Low | Pause button combined a changing label with `aria-pressed` (double announcement) | Label-only toggle |

## 3. Sheet → menu deviations (all deliberate, please confirm)

1. **M11/M12**: «خدمات تخصصی» appears twice under «توانمندی‌ها و تخصص‌ها». Rendered once.
2. **K12**: empty cell. Skipped.
3. **G28**: English typo "Hardenig" → "Hardening" (only used in data; the UI shows the Persian label).
4. **G29**: English says "Network Configuration" (a copy of G24) but the Persian says «مقاوم سازی تجهیزات شبکه».
   Stored as "Network Device Hardening".
5. **C18 «نرم‌افزارها و لایسنس‌ها»** has no children (earlier sheets: «در مرحله تصمیم»). Shown as a heading link
   under Endpoint Security.
6. **K17 «آموزش‌های ویدئویی»** (under «منابع آموزشی») duplicates K19 (under «فیلم های آموزشی»). **Kept both** as in the
   sheet. Recommend removing one.
7. **«ارتباط با ما»** has only 3 links, so it is a small dropdown, not a mega panel (don't force a mega panel for 3 links).
8. **«مشاوره تخصصی»** (yellow/red in the sheet) is the primary CTA button, not a menu.
9. Top-level triggers are **buttons** (open on click/hover/keyboard). Each section's landing page is the
   «همه …» link in the panel header, so there's no hidden hover-only path.

## 4. Pattern decisions (from the references)

- **Disclosure navigation** (button + `aria-expanded` + `aria-controls`), not `role="menu"`, which is what the W3C recommends
  for site navigation. Panels follow their trigger in the DOM, so Tab goes from the trigger into its panel.
- **Everything visible at once** inside a panel (grouped columns + one feature card), instead of a hover rail with
  hidden tabs. Fewer interactions, no "diagonal hover" problem, full-width panels.
- **Feature card per panel** has a real job: a consultation CTA, a **warranty lookup** (after-sales) and a phone number (about).
- English names are shown only where they help scanning (brands/products). Group headings get an English eyebrow.
- Icons only at the top level, using the icons from the sheet (box, bulb, wrench, headset, cap, building, envelope).
- Mobile: native `<details name>` accordions (exclusive, no JS, accessible), 44 px+ targets, CTA pinned at the bottom.
- Carousels: no autoplay under `prefers-reduced-motion`; a pause control (WCAG 2.2.2); the CSS progress animation **is**
  the timer, so the visible progress and the real timer can't drift; RTL swipe/arrow direction.

## 5. Open items / risks

- **Font licence (action needed):** IRANSansX is a commercial font and this GitHub repo is **public**, so the woff2
  files can be downloaded from the repo. Make the repo private, or keep fonts out of git and inject them at build time.
- Copy in feature cards, slider texts and panel intros is **draft**. Replace it with Figma/client copy.
- Product renders come from the old site (low resolution, some reused across sliders). Replace with Figma assets.
- `isNew` links are proposed slugs. They need real pages + redirects in the Next.js site.
- Font Awesome CSS includes all icon classes (~120 kB CSS, 30 kB gzip). For production, subset (or use the SVG core
  with only the used icons).
- Search is not part of the sheet, so it isn't included. Worth adding for a B2B product catalogue.
