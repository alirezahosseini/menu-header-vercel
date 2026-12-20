/**
 * Slider content (draft copy, to be replaced with the final Figma/client copy).
 * Product images are official vendor product shots (see REVIEW.md §5 for sources).
 */
import type { T } from "../i18n";

const t = (fa: string, en: string): T => ({ fa, en });

export type Cta = { label: T; href: string; consult?: boolean };
export type HeroSlide = {
  id: string;
  eyebrow: T;
  title: T;
  /** yellow line under the title (Figma) */
  subtitle: T;
  text: T;
  primary: Cta;
  secondary?: Cta;
  image?: { src: string; alt: T };
  steps?: { icon: string; label: T }[];
};

/* Home Page sheet: «Slider 1 of 3». Slide 1 follows the designer's Figma hero; Figma marks the
   slider copy as decorative, so all three are placeholders for the final copy. */
export const heroSlides: HeroSlide[] = [
  {
    id: "security",
    eyebrow: t("امنیت . اعتماد . مشتری‌مداری", "Security · Trust · Customer focus"),
    title: t("تجهیزات امنیتی شبکه", "Network security equipment"),
    subtitle: t("بزرگترین توزیع کننده کشور", "The country's largest distributor"),
    text: t(
      "تأمین فایروال و تجهیزات امنیت شبکه از برندهای معتبر، همراه با مشاوره انتخاب، پیکربندی و پشتیبانی تخصصی.",
      "Firewalls and network security equipment from leading vendors, with selection advice, configuration and expert support.",
    ),
    primary: { label: t("مشاهده محصولات", "View products"), href: "/products/" },
    secondary: { label: t("درخواست مشاوره", "Request a consultation"), href: "/consulting/", consult: true },
    image: { src: "fortigate", alt: t("فایروال فورتی گیت", "FortiGate firewall appliance") },
  },
  {
    id: "storage",
    eyebrow: t("ذخیره‌سازی . پشتیبان‌گیری . بازیابی", "Storage · Backup · Recovery"),
    title: t("ذخیره‌سازی و مدیریت داده", "Storage & data management"),
    subtitle: t("سینولوژی و کیونپ", "Synology and QNAP"),
    text: t(
      "ذخیره‌سازی متمرکز، پشتیبان‌گیری و دسترسی امن به داده‌های سازمان با ذخیره‌سازهای تحت شبکه.",
      "Centralized storage, backup and secure access to your organization's data with network-attached storage.",
    ),
    primary: { label: t("مشاهده محصولات", "View products"), href: "/product-cat/storage/" },
    secondary: { label: t("راهکارهای ذخیره‌سازی", "Storage solutions"), href: "/solutions/data-storage/" },
    image: { src: "synology", alt: t("ذخیره‌ساز تحت شبکه سینولوژی", "Synology NAS") },
  },
  {
    id: "services",
    eyebrow: t("مشاوره . اجرا . پشتیبانی", "Consulting · Delivery · Support"),
    title: t("خدمات تخصصی شبکه", "Professional network services"),
    subtitle: t("از ارزیابی تا پشتیبانی", "From assessment to support"),
    text: t(
      "یک مسیر روشن برای هر پروژه: مشاوره، طراحی، تأمین، پیاده‌سازی، پیکربندی و پشتیبانی.",
      "One clear path for every project: consulting, design, supply, implementation, configuration and support.",
    ),
    primary: { label: t("مشاهده خدمات تخصصی", "View services"), href: "/services/" },
    secondary: { label: t("درخواست مشاوره", "Request a consultation"), href: "/consulting/", consult: true },
    // The six service groups of the header sheet, column G
    steps: [
      { icon: "fa-clipboard-check", label: t("مشاوره و ارزیابی", "Consulting & assessment") },
      { icon: "fa-diagram-project", label: t("طراحی و معماری", "Design & architecture") },
      { icon: "fa-truck-fast", label: t("تأمین و استقرار", "Procurement & deployment") },
      { icon: "fa-plug-circle-check", label: t("پیاده‌سازی", "Implementation") },
      { icon: "fa-sliders", label: t("پیکربندی و بهینه‌سازی", "Configuration & tuning") },
      { icon: "fa-user-gear", label: t("پشتیبانی و آموزش", "Support & training") },
    ],
  },
];
