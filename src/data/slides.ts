/**
 * Slider content (draft copy, to be replaced with the final Figma/client copy).
 * Product images are official vendor product shots (see REVIEW.md §5 for sources).
 */
import type { T } from "../i18n";

const t = (fa: string, en: string): T => ({ fa, en });

export type Cta = { label: T; href: string };
export type HeroSlide = {
  id: string;
  eyebrow: T;
  title: T;
  text: T;
  points: T[];
  primary: Cta;
  secondary: Cta;
  image?: { src: string; alt: T };
  steps?: { icon: string; label: T }[];
};

export const heroSlides: HeroSlide[] = [
  {
    id: "fortigate",
    eyebrow: t("Fortinet FortiGate", "Fortinet FortiGate"),
    title: t("فایروال نسل جدید برای شبکه سازمان", "Next-generation firewalls for the enterprise"),
    text: t(
      "حفاظت یکپارچه در برابر تهدیدات، از شعب کوچک تا دیتاسنتر؛ با تأمین، پیکربندی و پشتیبانی تخصصی.",
      "Integrated threat protection from branch office to data center, with expert supply, configuration and support.",
    ),
    points: [t("تأمین اصل", "Genuine supply"), t("پیکربندی و مقاوم‌سازی", "Configuration & hardening"), t("پشتیبانی فنی", "Technical support")],
    primary: { label: t("مشاهده فورتی گیت", "Explore FortiGate"), href: "/brands/فورتی-گیت-fortigate/" },
    secondary: { label: t("مشاوره انتخاب مدل", "Get sizing advice"), href: "/consulting/" },
    image: { src: "fortigate", alt: t("فایروال فورتی گیت", "FortiGate firewall appliance") },
  },
  {
    id: "sophos",
    eyebrow: t("Sophos XGS", "Sophos XGS"),
    title: t("فایروال‌های سوفوس با حفاظت هماهنگ", "Sophos firewalls with synchronized security"),
    text: t(
      "دید کامل بر ترافیک شبکه و پاسخ خودکار به تهدیدات، با مدیریت ساده و متمرکز.",
      "Full visibility into network traffic and automated threat response, with simple central management.",
    ),
    points: [t("حفاظت هماهنگ", "Synchronized security"), t("مدیریت متمرکز", "Central management"), t("گارانتی معتبر", "Valid warranty")],
    primary: { label: t("مشاهده سوفوس", "Explore Sophos"), href: "/brands/sophos-سوفوس/" },
    secondary: { label: t("مقایسه مدل‌ها", "Compare models"), href: "/consulting/" },
    image: { src: "sophos-xgs", alt: t("فایروال سوفوس XGS", "Sophos XGS firewall appliance") },
  },
  {
    id: "storage",
    eyebrow: t("Synology · QNAP", "Synology · QNAP"),
    title: t("ذخیره‌سازی تحت شبکه برای داده‌های سازمان", "Network storage for business-critical data"),
    text: t(
      "ذخیره‌سازی متمرکز، پشتیبان‌گیری و دسترسی امن به داده‌ها با ذخیره‌سازهای سینولوژی و کیونپ.",
      "Centralized storage, backup and secure data access with Synology and QNAP systems.",
    ),
    points: [t("ذخیره‌سازی متمرکز", "Centralized storage"), t("پشتیبان‌گیری", "Backup"), t("بازیابی سریع", "Fast recovery")],
    primary: { label: t("محصولات ذخیره‌سازی", "Storage products"), href: "/product-cat/storage/" },
    secondary: { label: t("راهکارهای ذخیره‌سازی", "Storage solutions"), href: "/solutions/data-storage/" },
    image: { src: "synology", alt: t("ذخیره‌ساز تحت شبکه سینولوژی", "Synology NAS") },
  },
  {
    id: "services",
    eyebrow: t("خدمات تخصصی", "Professional services"),
    title: t("از ارزیابی تا پشتیبانی، کنار تیم فناوری شما", "From assessment to support, alongside your IT team"),
    text: t(
      "یک مسیر روشن برای هر پروژه: مشاوره، طراحی، تأمین، پیاده‌سازی، پیکربندی و پشتیبانی.",
      "One clear path for every project: consulting, design, supply, implementation, configuration and support.",
    ),
    points: [],
    primary: { label: t("مشاهده خدمات", "Explore services"), href: "/services/" },
    secondary: { label: t("درخواست مشاوره", "Request a consultation"), href: "/consulting/" },
    // The six service groups of sheet column G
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

export type SolutionSlide = {
  id: string;
  icon: string;
  title: T;
  text: T;
  href: string;
  /** index into the «راهکارها» menu groups: the chips reuse its links */
  menuGroup: number;
  /** related product ids (from data/menu.ts) shown on the visual */
  products: string[];
};

export const solutionSlides: SolutionSlide[] = [
  {
    id: "network-security",
    icon: "fa-shield-halved",
    title: t("امنیت شبکه و اطلاعات", "Network & Information Security"),
    text: t(
      "حفاظت لایه‌به‌لایه از شبکه سازمان، برنامه‌های وب، ایمیل و نقاط پایانی؛ با مدیریت و تحلیل متمرکز رویدادها.",
      "Layered protection for your network, web apps, email and endpoints, with centralized management and event analytics.",
    ),
    href: "/solutions/network-security/",
    menuGroup: 0,
    products: ["fortigate", "fortiweb", "fortimail"],
  },
  {
    id: "data-storage",
    icon: "fa-database",
    title: t("ذخیره‌سازی و مدیریت داده", "Data Storage & Management"),
    text: t(
      "ذخیره‌سازی متمرکز و سازمانی، NAS و توسعه ظرفیت؛ همراه با مدیریت و دسترسی کنترل‌شده به داده‌ها.",
      "Centralized and enterprise storage, NAS and capacity expansion, with controlled access to your data.",
    ),
    href: "/solutions/data-storage/",
    menuGroup: 1,
    products: ["synology", "qnap"],
  },
  {
    id: "business-continuity",
    icon: "fa-life-ring",
    title: t("حفاظت از داده و تداوم کسب‌وکار", "Data Protection & Business Continuity"),
    text: t(
      "پشتیبان‌گیری، بازیابی اطلاعات و بازیابی پس از بحران؛ تا خدمات IT در شرایط بحرانی هم ادامه پیدا کند.",
      "Backup, data recovery and disaster recovery, so IT services keep running when it matters most.",
    ),
    href: "/solutions/business-continuity/",
    menuGroup: 2,
    products: ["qnap", "synology"],
  },
  {
    id: "network-infrastructure",
    icon: "fa-network-wired",
    title: t("زیرساخت شبکه و ارتباطات", "Network Infrastructure"),
    text: t(
      "طراحی، توسعه و بهینه‌سازی زیرساخت شبکه، متناسب با رشد سازمان.",
      "Design, build-out and optimization of network infrastructure that grows with you.",
    ),
    href: "/solutions/network-infrastructure/",
    menuGroup: 3,
    products: ["fortimanager", "fortianalyzer"],
  },
];
