/**
 * Slider content (draft copy, to be replaced with the final Figma/client copy).
 * Product images are official vendor product shots (see REVIEW.md §5 for sources).
 */
import type { T } from "../i18n";

const t = (fa: string, en: string): T => ({ fa, en });

export type Cta = { label: T; href: string; consult?: boolean };
export type HeroSlide = {
  id: string;
  /** short name on the slider's tab */
  tab: T;
  eyebrow: T;
  title: T;
  /** yellow line under the title (Figma) */
  subtitle: T;
  text: T;
  primary: Cta;
  secondary?: Cta;
  image?: { src: string; alt: T };
  steps?: { icon: string; label: T; href: string }[];
  /** value-proposition slide: animated brand origin → Iran map (components/sliders/BrandMap) */
  map?: boolean;
  /** autoplay time for this slide, ms (default: the slider interval) */
  duration?: number;
};

/* Home Page sheet: «Slider 1 of 3», plus the client's value-proposition map slide in front.
   The Figma hero is slide 2; Figma marks the slider copy as decorative, so the copy of slides 2–4
   is a placeholder for the final text. */
export const heroSlides: HeroSlide[] = [
  {
    /* Client (Manetco): "the interactive map is really a value proposition": brands imported
       from their home countries, then distributed across Iran from Tehran and Fars. */
    id: "brands",
    tab: t("از مبدا تا ایران", "From source to Iran"),
    eyebrow: t("تامین‌کننده اصلی برندهای سبد مانتکو", "Main supplier of the brands in Manetco's portfolio"),
    title: t("از مبدا برند تا سراسر ایران", "From the brand's home country to all of Iran"),
    subtitle: t("واردات از مبدا، توزیع از تهران و شیراز", "Imported at source, distributed from Tehran and Shiraz"),
    text: t(
      "برندهای سبد مانتکو از کشور سازنده تامین و از دفتر مرکزی تهران و دفتر جنوب در شیراز به سازمان‌ها در سراسر کشور می‌رسند.",
      "The brands in Manetco's portfolio are sourced from their home countries and reach organisations across the country from our Tehran head office and our southern base in Shiraz.",
    ),
    primary: { label: t("مشاهده برندها", "View brands"), href: "/brands/" },
    secondary: { label: t("درخواست مشاوره", "Request a consultation"), href: "/consulting/", consult: true },
    map: true,
    duration: 16000,
  },
  {
    id: "security",
    tab: t("امنیت شبکه", "Network security"),
    eyebrow: t("امنیت . اعتماد . مشتری‌مداری", "Security · Trust · Customer focus"),
    title: t("تجهیزات امنیتی شبکه", "Network security equipment"),
    subtitle: t("بزرگترین توزیع کننده کشور", "The country's largest distributor"),
    text: t(
      "تامین فایروال و تجهیزات امنیت شبکه از برندهای معتبر، همراه با مشاوره انتخاب، پیکربندی و پشتیبانی تخصصی.",
      "Firewalls and network security equipment from leading vendors, with selection advice, configuration and expert support.",
    ),
    primary: { label: t("مشاهده محصولات", "View products"), href: "/products/" },
    secondary: { label: t("درخواست مشاوره", "Request a consultation"), href: "/consulting/", consult: true },
    image: { src: "fortigate", alt: t("فایروال فورتی گیت", "FortiGate firewall appliance") },
  },
  {
    id: "storage",
    tab: t("ذخیره‌سازی داده", "Data storage"),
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
    tab: t("خدمات تخصصی", "Services"),
    eyebrow: t("مشاوره . اجرا . پشتیبانی", "Consulting · Delivery · Support"),
    title: t("خدمات تخصصی شبکه", "Professional network services"),
    subtitle: t("از ارزیابی تا پشتیبانی", "From assessment to support"),
    text: t(
      "یک مسیر روشن برای هر پروژه: مشاوره، طراحی، تامین، پیاده‌سازی، پیکربندی و پشتیبانی.",
      "One clear path for every project: consulting, design, supply, implementation, configuration and support.",
    ),
    primary: { label: t("مشاهده خدمات تخصصی", "View services"), href: "/services/" },
    secondary: { label: t("درخواست مشاوره", "Request a consultation"), href: "/consulting/", consult: true },
    // The six service groups of the header sheet, column G
    steps: [
      { icon: "fa-clipboard-check", label: t("مشاوره و ارزیابی", "Consulting & assessment"), href: "/services/consulting/" },
      { icon: "fa-diagram-project", label: t("طراحی و معماری", "Design & architecture"), href: "/services/design/" },
      { icon: "fa-truck-fast", label: t("تامین و استقرار", "Procurement & deployment"), href: "/services/procurement/" },
      { icon: "fa-plug-circle-check", label: t("پیاده‌سازی", "Implementation"), href: "/services/implementation/" },
      { icon: "fa-sliders", label: t("پیکربندی و بهینه‌سازی", "Configuration & tuning"), href: "/services/configuration/" },
      { icon: "fa-user-gear", label: t("پشتیبانی و آموزش", "Support & training"), href: "/services/support/" },
    ],
  },
];
