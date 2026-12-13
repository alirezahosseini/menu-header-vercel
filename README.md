# Manetco: mega menu + sliders (preview)

Standalone **React 19 + Vite 7 + Tailwind CSS v4** preview of the new manetco.ir header, built from the
**Final** sheet of `Manetco Menu Architecture-1405.09.15.xlsx`. It uses **Font Awesome Free 7** and the
**IRANSansX** font (Farsi numerals, self-hosted). Persian only, RTL.

- Mega menu: 9 top-level items exactly as in the sheet (6 mega panels, 1 small dropdown, Home link,
  «مشاوره تخصصی» CTA). Mobile: off-canvas drawer with nested accordions.
- Slider 1: hero, 4 slides (FortiGate · Sophos XGS · Synology/QNAP · specialist services).
- Slider 2: solutions, 4 slides. Its chips are read from the «راهکارها» menu data, so menu and slider can't drift apart.

Review notes, sheet deviations and open decisions: **[REVIEW.md](REVIEW.md)**.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-safe production build → dist/
npm run preview
```

Vercel: framework **Vite**, build `npm run build`, output `dist` (auto-detected). `vercel.json` rewrites every
path to `/` because the menu links point at real site URLs that don't exist in this preview.

## Where things live

| What | File |
|---|---|
| Menu content (single source of truth, 1:1 with the sheet) | `src/data/menu.ts` |
| Slider content | `src/data/slides.ts` |
| Desktop header, hover intent, keyboard | `src/components/header/SiteHeader.tsx` |
| Mega panel layout + feature cards | `src/components/header/MegaPanel.tsx` |
| Mobile drawer | `src/components/header/MobileNav.tsx` |
| Carousel behaviour (autoplay, pause, swipe, a11y) | `src/hooks/useCarousel.ts` |
| Sliders | `src/components/sliders/*` |
| Design tokens (`@theme`), fonts, motion | `src/index.css` |

To change the menu, edit `src/data/menu.ts` only. Links with `isNew: true` point at pages that don't exist
on the live site yet (proposed slugs). Every other href is a real live URL taken from the manetco.ir sitemaps.

## Assets

- `public/fonts/`: IRANSansX FaNum woff2 (400/500/600/700/800). Commercial font, see REVIEW.md §5.
- `public/images/`: product renders from the client's own old site (converted to WebP), white logo, and the
  data-centre background from the previous version of this repo.
