import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const Arrow = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M19 12H5m7 7-7-7 7-7" />
  </svg>
);

export const Chevron = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const SearchIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.6-3.6" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const MenuIcon = (p: P) => (
  <svg {...base} strokeWidth={2} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const TicketIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 8V6h16v2a2 2 0 0 0 0 4v2H4v-2a2 2 0 0 0 0-4Z" />
    <path d="M14 6v12" strokeDasharray="2 2.4" />
  </svg>
);

export const UserIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
  </svg>
);

export const CompareIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M7 4v16M17 4v16M3 8h8M13 16h8" />
  </svg>
);

/* Social glyphs: simple outline marks in the same stroke style (no brand artwork). */
export const WhatsAppIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6Z" />
    <path d="M9.3 9.2c.3 2.4 2 4.6 5.5 5.6l1-1.2-1.6-.9-.7.7c-1-.5-1.8-1.3-2.3-2.3l.7-.7-.9-1.6Z" strokeWidth={1.3} />
  </svg>
);

export const TelegramIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m20.5 4.5-17 6.6 5.4 2 2 6.4 3-3.6 4.6 3.4Z" />
    <path d="m8.9 13.1 7.6-5.1-5.6 6.1" />
  </svg>
);

export const InstagramIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="16.9" cy="7.1" r="0.6" fill="currentColor" stroke="none" />
  </svg>
);

export const LinkedInIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="4" y="4" width="16" height="16" rx="2.5" />
    <path d="M8.5 10.5v5.5M8.5 7.9v.1M12 16v-5.5M12 13c0-1.5 1-2.5 2.2-2.5S16 11.3 16 12.8V16" />
  </svg>
);

export const ShieldIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3 4.5 5.8v5.6c0 4.3 3.2 7.9 7.5 8.6 4.3-.7 7.5-4.3 7.5-8.6V5.8L12 3Z" />
    <path d="m9 12 2.2 2.2L15.4 10" />
  </svg>
);

export const DiamondIcon = (p: P) => (
  <svg viewBox="0 0 16 16" fill="none" aria-hidden {...p}>
    <path d="M8 1 15 8 8 15 1 8Z" stroke="currentColor" strokeWidth="1.2" />
  </svg>
);

/** The Manetco logomark — extracted from provided brand identity */
export const LOGO_BASE64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALMAAAAvCAMAAACfbgv5AAADAFBMVEX///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////+/LkhhAAAA/3RSTlMAAQIDBAUGBwgJCgsMDQ4PEBESExQVFhcYGRobHB0eHyAhIiMkJSYnKCkqKywtLi8wMTIzNDU2Nzg5Ojs8PT4/QEFCQ0RFRkdISUpLTE1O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";
