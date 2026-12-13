# Review: Manetco mega menu + sliders (v2)

This pass covered v2: the IT-company redesign, Persian/English versions, the new products mega menu and real product photos.
The work was reviewed twice "as art director" at 1440 px desktop and 390 px mobile, in both Persian (RTL) and English (LTR).

## 1. Verification

| Check | Result |
|---|---|
| `tsc --noEmit` (strict) + `vite build` | clean |
| axe-core 4.10 (WCAG 2.0/2.1/2.2 A+AA + best practice), fa + en: page, all 7 panels open, mobile drawer | 0 violations, except one transient hit (a slider CTA measured mid-fade during autoplay) |
| Horizontal overflow at 390 px (fa + en) | none |
| Keyboard: ←/→ between top items (mirrored in English), ↓ into panel, Esc closes and returns focus, ↑/↓ between product categories (tabs pattern) | pass |
| Language switch: `/` ⇄ `/en`, `lang`/`dir`/title update, IRANSansX FaNum (fa) / IRANSansX (en) | pass |
| Product images (9) load, transparent backgrounds | pass |

## 2. Changes from v1

- **Persian / English.** The EN / فا toggle is a real link (`/en`), upgraded to an in-place View Transition. All menu, slider and UI strings are bilingual.
  The Persian UI no longer shows English text, except product/brand names (FortiGate, Synology…). Buyers search for those in Latin script.
- **Products mega menu rebuilt.**
  - Dark category rail laid out as vertical tabs (APG Tabs pattern). Hover switches categories instantly; there is no diagonal-hover problem because the rail sits beside the content.
  - Product cards show real vendor photography. Container queries pick the card layout.
  - "Related solutions" chips appear where a category has fewer products.
  - A value strip shows genuine supply/warranty, installation and support.
  - Categories with no products yet appear as plain links marked "به‌زودی" (coming soon).
- **IT-solution visual language.**
  - Dark glass header, and panels that float as cards.
  - Animated conic-gradient border (orange/cyan) on spotlight cards and the CTA.
  - Tech-grid and dotted textures.
- **Modern CSS (with fallbacks).**
  - `anchor-name`/`position-anchor`: a sliding nav indicator.
  - `@property`: the animated border.
  - `:has()`: header state, scroll lock, sibling dimming.
  - `@starting-style`: category fade-in.
  - `::details-content` + `interpolate-size`: animated accordions.
  - Container queries.
  - Scroll-driven header elevation.
  - View Transitions.
  - Also used: `color-mix()`, `oklch()`, logical properties, `text-wrap`, `dvh`, `inert`.
- **Logo** is rebuilt from the client's high-resolution `logoM.png` (bilingual lockup), not the 179 px banner.
- **Hero** shows the product photo on mobile too.

## 3. Art-direction findings, all fixed

| Finding (from the v1 screenshot and reviews) | Fix |
|---|---|
| English eyebrow above every Persian heading; products named twice (fa + en) | Removed; Persian only, plus Latin product names |
| Products panel was a flat text list with large empty areas | Category rail + photo cards + related solutions + value strip |
| Tall orange focus box around the full-height trigger | The focus ring wraps the label only |
| Vendor eyebrow repeated the product name (Kaspersky / Kaspersky) | Vendor line removed |
| Single-product category produced one huge card | Half-width card + related-solution chips |
| Kaspersky image had a big baked-in caption | Cropped to the emblem |
| Nav underline sat in the middle of the page | Anchor-positioned indicator scoped correctly |
| English UI: "1 products" | Singular/plural handled |

## 4. Sheet → menu deviations (unchanged from v1, please confirm)

1. «خدمات تخصصی» is listed twice under «توانمندی‌ها»; it is rendered once.
2. «آموزش‌های ویدئویی» appears under two groups; both are kept, as in the sheet.
3. G28/G29 English typos were fixed ("Hardening", "Network Device Hardening").
4. «نرم‌افزارها و لایسنس‌ها» has no products yet, so it is shown as "coming soon".
5. «ارتباط با ما» is a small dropdown. «مشاوره تخصصی» is the primary CTA.
6. English labels for groups the sheet has only in Persian (after-sales, academy, about) are my translations. Please review them.

## 5. Image sources (official vendor material)

| Product | Source |
|---|---|
| FortiGate (400G series) | Fortinet FortiGate 400G datasheet |
| FortiWeb, FortiManager (410G), FortiAnalyzer (1000G) | Official Fortinet datasheets (fortinet.com) |
| FortiMail | Older Fortinet datasheet (current datasheets have no hardware photo) |
| Sophos XGS 6500 | Sophos product render via reseller Avanet (sophos.com blocks automated access) |
| Synology DS1823xs+ | synology.com |
| QNAP TS-h1290FX | qnap.com |
| Kaspersky Endpoint Security for Business | kaspersky.com product emblem |

Vendor marketing images are normally fine for authorised resellers. Confirm Manetco's partner status before launch.

## 6. Open items

- **Font licence:** IRANSansX is commercial and the GitHub repo is public, so the font files can be downloaded. Make the repo private.
- Slider and card copy is draft. The Figma copy will replace it.
- `isNew` links are proposed slugs. They need real pages and redirects.
- Font Awesome ships every icon (~32 kB CSS gzip). Subset it for production.
