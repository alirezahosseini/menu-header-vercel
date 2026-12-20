/**
 * Manetco main navigation: the single source of truth.
 *
 * Structure and Persian labels are transcribed from "Manetco Menu Architecture-1405.09.15.xlsx",
 * sheet **Final** (columns A…Q). English labels come from the sheet where it has them
 * (products, solutions, services) and are translated for the rest. Deviations: REVIEW.md §3.
 *
 * hrefs: live manetco.ir URLs (from the live sitemaps) are reused so SEO equity is kept.
 * `isNew: true` marks pages that don't exist yet (proposed slugs).
 */
import type { T } from "../i18n";

export type NavLink = { label: T; href: string; isNew?: boolean };
export type NavGroup = { title: T; icon: string; href?: string; isNew?: boolean; items: NavLink[] };

export type Product = {
  id: string;
  /** Product / brand name, written in Latin in both languages (that's how buyers search for it) */
  name: string;
  vendor: string;
  desc: T;
  href: string;
  image: string;
  isNew?: boolean;
};
export type ProductSection = { title: T; products: Product[] };
export type ProductCategory = {
  id: string;
  title: T;
  icon: string;
  summary: T;
  href: string;
  isNew?: boolean;
  products: Product[];
  sections?: ProductSection[];
};

export type Feature =
  | { kind: "cta"; eyebrow: T; title: T; text: T; cta: { label: T; href: string } }
  | { kind: "warranty"; eyebrow: T; title: T; text: T; action: string }
  | { kind: "contact"; eyebrow: T; title: T; cta: { label: T; href: string } };

type Base = { id: string; label: T };
export type MenuItem =
  | (Base & { type: "link"; href: string })
  | (Base & { type: "cta"; href: string; icon: string })
  | (Base & { type: "dropdown"; icon: string; items: (NavLink & { icon: string })[] })
  | (Base & { type: "products"; icon: string; intro: T; all: { label: T; href: string }; categories: ProductCategory[]; feature: Feature })
  | (Base & { type: "mega"; icon: string; intro: T; cols: 3 | 4; all: { label: T; href: string }; groups: NavGroup[]; feature: Feature });

const t = (fa: string, en: string): T => ({ fa, en });
const L = (fa: string, en: string, href: string, isNew = true): NavLink => ({ label: t(fa, en), href, isNew });

/* Existing live URLs (decoded from the brand / page / product-cat sitemaps) */
const URL = {
  fortigate: "/brands/فورتی-گیت-fortigate/",
  sophos: "/brands/sophos-سوفوس/",
  fortiweb: "/brands/فورتی-وب-fortiweb/",
  fortimanager: "/brands/فورتی-منیجر-forti-manager/",
  fortianalyzer: "/brands/fortianalyzer-فورتی\u200c-آنالایزر/",
  kaspersky: "/brands/کسپرسکی-kaspersky/",
  synology: "/brands/سینولوژی-synology/",
  guarantee: "/guarantee/",
  survey: "/survey/",
  complaints: "/complaints/",
  about: "/about-us/",
  contact: "/contact-us/",
  careers: "/استخدام-در-ماهان-شبکه/",
  blog: "/blog/",
};

const CONSULT = "/consulting/";

/* ---------------- Products (sheet column C) ---------------- */
const P = {
  fortigate: {
    id: "fortigate", name: "FortiGate", vendor: "Fortinet", href: URL.fortigate, image: "fortigate",
    desc: t("فایروال نسل جدید", "Next-generation firewall"),
  },
  sophos: {
    id: "sophos", name: "Sophos XGS", vendor: "Sophos", href: URL.sophos, image: "sophos-xgs",
    desc: t("فایروال و حفاظت هماهنگ شبکه", "Firewall with synchronized security"),
  },
  fortiweb: {
    id: "fortiweb", name: "FortiWeb", vendor: "Fortinet", href: URL.fortiweb, image: "fortiweb",
    desc: t("فایروال برنامه‌های وب", "Web application firewall"),
  },
  fortimail: {
    id: "fortimail", name: "FortiMail", vendor: "Fortinet", href: "/brands/fortimail/", image: "fortimail", isNew: true,
    desc: t("امنیت ایمیل سازمانی", "Secure email gateway"),
  },
  fortimanager: {
    id: "fortimanager", name: "FortiManager", vendor: "Fortinet", href: URL.fortimanager, image: "fortimanager",
    desc: t("مدیریت متمرکز تجهیزات امنیتی", "Centralized security management"),
  },
  fortianalyzer: {
    id: "fortianalyzer", name: "FortiAnalyzer", vendor: "Fortinet", href: URL.fortianalyzer, image: "fortianalyzer",
    desc: t("تحلیل و ثبت رویدادهای امنیتی", "Security Analytics & Logging"),
  },
  kaspersky: {
    id: "kaspersky", name: "Kaspersky", vendor: "Kaspersky", href: URL.kaspersky, image: "kaspersky",
    desc: t("امنیت نقاط پایانی سازمان", "Endpoint security for business"),
  },
  qnap: {
    id: "qnap", name: "QNAP", vendor: "QNAP", href: "/brands/qnap/", image: "qnap", isNew: true,
    desc: t("ذخیره‌ساز تحت شبکه سازمانی", "Business network-attached storage"),
  },
  synology: {
    id: "synology", name: "Synology", vendor: "Synology", href: URL.synology, image: "synology",
    desc: t("ذخیره‌سازی و پشتیبان‌گیری داده", "Storage & data protection"),
  },
} satisfies Record<string, Product>;

export const products = P;

export const productCategories: ProductCategory[] = [
  {
    id: "network-security",
    title: t("امنیت شبکه و اطلاعات", "Network & Information Security"),
    icon: "fa-shield-halved",
    summary: t(
      "فایروال، امنیت وب و ایمیل، با مدیریت و تحلیل متمرکز.",
      "Firewalls, web and email security, with centralized management and analytics.",
    ),
    href: "/product-cat/firewall/",
    products: [P.fortigate, P.sophos, P.fortiweb, P.fortimail],
    sections: [
      { title: t("مدیریت متمرکز امنیت شبکه", "Network Security Management"), products: [P.fortimanager] },
      { title: t("تحلیل و ثبت رویدادهای امنیتی", "Security Analytics & Logging"), products: [P.fortianalyzer] },
    ],
  },
  {
    id: "endpoint",
    title: t("امنیت نقاط پایانی", "Endpoint Security"),
    icon: "fa-laptop-code",
    summary: t(
      "حفاظت از رایانه‌ها، سرورها و دستگاه‌های کاربران در برابر بدافزار و حملات هدفمند.",
      "Protect workstations, servers and user devices against malware and targeted attacks.",
    ),
    href: "/product-cat/antivirus/",
    products: [P.kaspersky],
  },
  {
    id: "storage",
    title: t("ذخیره‌سازی و مدیریت داده", "Storage & Data Management"),
    icon: "fa-server",
    summary: t(
      "ذخیره‌سازهای تحت شبکه برای نگهداری، اشتراک و پشتیبان‌گیری داده‌های سازمان.",
      "Network storage to keep, share and back up your organization's data.",
    ),
    href: "/product-cat/storage/",
    products: [P.synology, P.qnap],
  },
  {
    // C18: no products in the sheet yet ("در مرحله تصمیم" in the earlier sheets)
    id: "software",
    title: t("نرم‌افزارها و لایسنس‌ها", "Software & Licenses"),
    icon: "fa-key",
    summary: t("تأمین نرم‌افزار و لایسنس اصلی.", "Genuine software and license procurement."),
    href: "/product-cat/software-licenses/",
    isNew: true,
    products: [],
  },
];

/* ---------------- Full menu ---------------- */
export const menu: MenuItem[] = [
  { id: "home", type: "link", label: t("صفحه اصلی", "Home"), href: "/" },

  {
    id: "products",
    type: "products",
    label: t("محصولات", "Products"),
    icon: "fa-box-open",
    intro: t("تجهیزات امنیت شبکه و ذخیره‌سازی از برندهای معتبر", "Security and storage from leading vendors"),
    all: { label: t("همه محصولات", "All Products"), href: "/products/" },
    categories: productCategories,
    feature: {
      kind: "cta",
      eyebrow: t("انتخاب تجهیزات", "Sizing help"),
      title: t("کدام مدل برای سازمان شما مناسب است؟", "Which model fits your organization?"),
      text: t(
        "بر اساس تعداد کاربر، ترافیک و نیاز امنیتی، مدل مناسب را پیشنهاد می‌دهیم.",
        "We size the right model for your users, traffic and security needs.",
      ),
      cta: { label: t("مشاوره انتخاب مدل", "Get sizing advice"), href: CONSULT },
    },
  },

  {
    id: "solutions",
    type: "mega",
    cols: 3,
    label: t("راهکارها", "Solutions"),
    icon: "fa-lightbulb",
    intro: t("راهکارهای یکپارچه برای امنیت، داده و زیرساخت", "Integrated solutions for security, data and infrastructure"),
    all: { label: t("همه راهکارها", "All solutions"), href: "/solutions/" },
    groups: [
      {
        title: t("امنیت شبکه و اطلاعات", "Network & Information Security"),
        icon: "fa-shield-halved",
        href: "/solutions/network-security/",
        isNew: true,
        items: [
          L("حفاظت از شبکه سازمانی", "Enterprise Network Protection", "/solutions/network-security/enterprise-network-protection/"),
          L("امنیت برنامه‌های وب", "Web Application Security", "/solutions/network-security/web-application-security/"),
          L("امنیت ایمیل", "Email Security", "/solutions/network-security/email-security/"),
          L("مدیریت و تحلیل امنیت", "Security Management & Analytics", "/solutions/network-security/security-management-analytics/"),
          L("حفاظت از نقاط پایانی", "Endpoint Protection", "/solutions/network-security/endpoint-protection/"),
        ],
      },
      {
        title: t("ذخیره‌سازی و مدیریت داده", "Storage & Data Management"),
        icon: "fa-database",
        href: "/solutions/data-storage/",
        isNew: true,
        items: [
          L("ذخیره‌سازی متمرکز اطلاعات", "Centralized Data Storage", "/solutions/data-storage/centralized-storage/"),
          L("ذخیره‌سازی تحت شبکه", "Network-Attached Storage (NAS)", "/solutions/data-storage/nas/"),
          L("ذخیره‌سازی سازمانی", "Enterprise Storage", "/solutions/data-storage/enterprise-storage/"),
          L("توسعه ظرفیت ذخیره‌سازی", "Storage Capacity Expansion", "/solutions/data-storage/capacity-expansion/"),
          L("مدیریت و دسترسی به داده‌ها", "Data Management & Access", "/solutions/data-storage/data-management-access/"),
        ],
      },
      {
        title: t("حفاظت از داده و تداوم کسب‌وکار", "Data Protection & Business Continuity"),
        icon: "fa-life-ring",
        href: "/solutions/business-continuity/",
        isNew: true,
        items: [
          L("پشتیبان‌گیری از اطلاعات", "Data Backup", "/solutions/backup-service/", false),
          L("بازیابی اطلاعات", "Data Recovery", "/solutions/business-continuity/data-recovery/"),
          L("بازیابی پس از بحران", "Disaster Recovery", "/solutions/business-continuity/disaster-recovery/"),
          L("حفاظت از داده‌های سازمانی", "Enterprise Data Protection", "/solutions/business-continuity/enterprise-data-protection/"),
          L("تداوم خدمات و عملیات IT", "IT Service & Business Continuity", "/solutions/business-continuity/it-service-continuity/"),
        ],
      },
      {
        title: t("زیرساخت شبکه و ارتباطات", "Network Infrastructure"),
        icon: "fa-network-wired",
        href: "/solutions/network-infrastructure/",
        isNew: true,
        items: [
          L("طراحی و توسعه زیرساخت شبکه", "Network Infrastructure Design & Deployment", "/solutions/network-infrastructure/design-deployment/"),
          L("بهینه‌سازی عملکرد شبکه", "Network Performance Optimization", "/solutions/network-infrastructure/performance-optimization/"),
        ],
      },
      {
        title: t("پروژه‌ها و مطالعات موردی", "Projects & Case Studies"),
        icon: "fa-folder-open",
        href: "/case-studies/",
        isNew: true,
        items: [
          L("بانکداری و خدمات مالی", "Banking & Financial Services", "/case-studies/banking-financial-services/"),
          L("نفت، گاز و پتروشیمی", "Oil, Gas & Petrochemicals", "/case-studies/oil-gas-petrochemicals/"),
          L("سلامت و درمان", "Healthcare", "/case-studies/healthcare/"),
          L("آموزش و دانشگاه", "Education", "/case-studies/education/"),
        ],
      },
    ],
    feature: {
      kind: "cta",
      eyebrow: t("شروع پروژه", "Start a project"),
      title: t("راهکار مناسب را با هم طراحی کنیم", "Let's design the right solution together"),
      text: t(
        "از ارزیابی وضعیت فعلی تا طراحی و استقرار، کنار تیم فناوری اطلاعات شما هستیم.",
        "From assessment to design and rollout, we work alongside your IT team.",
      ),
      cta: { label: t("درخواست مشاوره", "Request a consultation"), href: CONSULT },
    },
  },

  {
    id: "services",
    type: "mega",
    cols: 3,
    label: t("خدمات تخصصی", "Services"),
    icon: "fa-wrench",
    intro: t("از ارزیابی و طراحی تا استقرار و پشتیبانی", "From assessment and design to rollout and support"),
    all: { label: t("همه خدمات", "All services"), href: "/services/" },
    groups: [
      {
        title: t("مشاوره و ارزیابی نیاز", "Consulting & Needs Assessment"),
        icon: "fa-clipboard-check",
        href: "/services/consulting/",
        isNew: true,
        items: [
          L("ارزیابی زیرساخت فناوری اطلاعات", "IT Infrastructure Assessment", "/services/consulting/it-infrastructure-assessment/"),
          L("مشاوره فنی", "Technical Consulting", "/services/consulting/technical-consulting/"),
          L("انتخاب تکنولوژی و راهکار", "Technology Selection", "/services/consulting/technology-selection/"),
          L("تحلیل نیازمندی‌ها", "Requirements Analysis", "/services/consulting/requirements-analysis/"),
        ],
      },
      {
        title: t("طراحی و معماری شبکه", "Network Design & Architecture"),
        icon: "fa-diagram-project",
        href: "/services/design/",
        isNew: true,
        items: [
          L("طراحی معماری شبکه", "Network Architecture Design", "/services/design/network-architecture/"),
          L("طراحی معماری امنیت", "Security Architecture Design", "/services/design/security-architecture/"),
          L("طراحی معماری ذخیره‌سازی", "Storage Architecture Design", "/services/design/storage-architecture/"),
          L("برنامه‌ریزی زیرساخت", "Infrastructure Planning", "/services/design/infrastructure-planning/"),
        ],
      },
      {
        title: t("تأمین و استقرار", "Procurement & Deployment"),
        icon: "fa-truck-fast",
        href: "/services/procurement/",
        isNew: true,
        items: [
          L("تأمین تجهیزات سازمانی", "Enterprise IT Equipment Supply", "/services/procurement/enterprise-equipment/"),
          L("تأمین نرم‌افزار و لایسنس", "Software & License Procurement", "/services/procurement/software-licenses/"),
          L("استقرار تجهیزات سخت‌افزاری", "Hardware Deployment", "/services/procurement/hardware-deployment/"),
        ],
      },
      {
        title: t("پیاده‌سازی و راه‌اندازی", "Implementation & Commissioning"),
        icon: "fa-plug-circle-check",
        href: "/services/implementation/",
        isNew: true,
        items: [
          L("پیاده‌سازی شبکه", "Network Implementation", "/services/implementation/network/"),
          L("استقرار راهکارهای امنیتی", "Security Solution Deployment", "/services/implementation/security/"),
          L("استقرار راهکارهای ذخیره‌سازی", "Storage Solution Deployment", "/services/implementation/storage/"),
          L("یکپارچه‌سازی سیستم‌ها", "System Integration", "/services/implementation/system-integration/"),
        ],
      },
      {
        title: t("پیکربندی و بهینه‌سازی", "Configuration & Optimization"),
        icon: "fa-sliders",
        href: "/services/configuration/",
        isNew: true,
        items: [
          L("پیکربندی شبکه", "Network Configuration", "/services/configuration/network/"),
          L("پیکربندی تجهیزات امنیتی", "Security Configuration", "/services/configuration/security/"),
          L("بهینه‌سازی عملکرد", "Performance Optimization", "/services/configuration/performance/"),
          L("تنظیم و بهینه‌سازی سیستم‌ها", "System Tuning", "/services/configuration/system-tuning/"),
          L("مقاوم سازی فایروال", "Firewall Hardening", "/services/configuration/firewall-hardening/"),
          L("مقاوم سازی تجهیزات شبکه", "Network Equipment Hardening", "/services/configuration/network-hardening/"),
        ],
      },
      {
        title: t("پشتیبانی و آموزش", "Support & Training"),
        icon: "fa-user-gear",
        href: "/services/support/",
        isNew: true,
        items: [
          L("پشتیبانی فنی", "Technical Support", "/services/support/technical-support/"),
          L("نگهداری پیشگیرانه", "Preventive Maintenance", "/services/support/preventive-maintenance/"),
          L("عیب‌یابی فنی", "Troubleshooting", "/services/support/troubleshooting/"),
          L("آموزش فنی", "Technical Training", "/services/support/technical-training/"),
        ],
      },
    ],
    feature: {
      kind: "cta",
      eyebrow: t("خدمات چرخه کامل", "Full lifecycle"),
      title: t("یک تیم، از ارزیابی تا پشتیبانی", "One team, from assessment to support"),
      text: t(
        "خدمات را جداگانه یا به‌صورت یک پروژه یکپارچه دریافت کنید.",
        "Take a single service, or run it all as one integrated project.",
      ),
      cta: { label: t("درخواست مشاوره", "Request a consultation"), href: CONSULT },
    },
  },

  {
    id: "after-sales",
    type: "mega",
    cols: 4,
    label: t("خدمات پس از فروش", "After-Sales"),
    icon: "fa-headset",
    intro: t("گارانتی، مرکز دانلود، نظرسنجی و پیگیری شکایات", "Warranty, downloads, surveys and complaints"),
    all: { label: t("همه خدمات پس از فروش", "All after-sales services"), href: "/after-sales/" },
    groups: [
      {
        title: t("گارانتی", "Warranty"),
        icon: "fa-certificate",
        href: URL.guarantee,
        items: [
          L("شرایط و ضوابط گارانتی", "Warranty Terms", URL.guarantee, false),
          L("استعلام وضعیت گارانتی", "Warranty Status Inquiry", "/guarantee/status/"),
          L("ثبت درخواست خدمات گارانتی", "Warranty Service Request", "/guarantee/request/"),
        ],
      },
      {
        title: t("مرکز دانلود", "Download Center"),
        icon: "fa-download",
        href: "/downloads/",
        isNew: true,
        items: [
          L("فریمور", "Firmware", "/downloads/firmware/"),
          L("نرم‌افزارها و ابزارهای کاربردی", "Software & Tools", "/downloads/software-tools/"),
          L("مستندات و راهنماها", "Documents & Guides", "/downloads/documents/"),
        ],
      },
      {
        title: t("نظرسنجی", "Surveys"),
        icon: "fa-square-poll-vertical",
        href: URL.survey,
        items: [
          L("نظرسنجی تجربه خرید", "Purchase Experience Survey", "/survey/purchase/"),
          L("نظرسنجی خدمات فنی", "Technical Services Survey", "/survey/technical-services/"),
        ],
      },
      {
        title: t("ثبت شکایت", "Complaints"),
        icon: "fa-comment-dots",
        href: URL.complaints,
        items: [
          L("ثبت شکایت جدید", "New Complaint", URL.complaints, false),
          L("پیگیری شکایت", "Track a Complaint", "/complaints/track/"),
        ],
      },
    ],
    feature: {
      kind: "warranty",
      eyebrow: t("دسترسی سریع", "Quick access"),
      title: t("استعلام وضعیت گارانتی", "Warranty Status Inquiry"),
      text: t("شماره سریال دستگاه", "Device serial number"),
      action: "/guarantee/status/",
    },
  },

  {
    id: "academy",
    type: "mega",
    cols: 4,
    label: t("آکادمی", "Academy"),
    icon: "fa-graduation-cap",
    intro: t("مقالات، کتابخانه، دوره‌ها و ویدئوهای آموزشی", "Articles, library, courses and training videos"),
    all: { label: t("ورود به آکادمی", "Visit the Academy"), href: "/academy/" },
    groups: [
      {
        title: t("پایگاه دانش", "Knowledge Base"),
        icon: "fa-book-open",
        href: "/academy/knowledge-base/",
        isNew: true,
        items: [
          L("مقالات تخصصی", "Articles", URL.blog, false),
          L("راهنماهای فنی", "Technical Guides", "/academy/knowledge-base/guides/"),
          L("پرسش‌های متداول (FAQ)", "FAQ", "/academy/knowledge-base/faq/"),
        ],
      },
      {
        title: t("کتابخانه", "Library"),
        icon: "fa-book",
        href: "/academy/library/",
        isNew: true,
        items: [
          L("کتاب‌های تخصصی", "Books", "/academy/library/books/"),
          L("مقالات و مستندات مرجع", "Reference Documents", "/academy/library/references/"),
          L("منابع مطالعاتی", "Reading Resources", "/academy/library/resources/"),
        ],
      },
      {
        title: t("منابع آموزشی", "Learning Resources"),
        icon: "fa-chalkboard-user",
        href: "/academy/courses/",
        isNew: true,
        items: [
          L("آموزش‌های امنیت شبکه", "Network Security Training", "/academy/courses/network-security/"),
          L("آموزش ذخیره‌سازی و مدیریت داده", "Storage & Data Management Training", "/academy/courses/storage/"),
          L("آموزش زیرساخت شبکه", "Network Infrastructure Training", "/academy/courses/network-infrastructure/"),
          L("آموزش‌های ویدئویی", "Video Tutorials", "/academy/courses/video/"),
        ],
      },
      {
        title: t("فیلم های آموزشی", "Training Videos"),
        icon: "fa-circle-play",
        href: "/academy/videos/",
        isNew: true,
        items: [
          L("آموزش‌های ویدئویی", "Video Tutorials", "/academy/videos/tutorials/"),
          L("وبینارها و رویدادهای آموزشی", "Webinars & Events", "/academy/videos/webinars/"),
          L("ویدئوهای معرفی محصولات و راهکارها", "Product & Solution Videos", "/academy/videos/product-intros/"),
        ],
      },
    ],
    feature: {
      kind: "cta",
      eyebrow: t("وبینارها و رویدادها", "Webinars & events"),
      title: t("از رویدادهای آموزشی جا نمانید", "Don't miss our training events"),
      text: t(
        "برنامه وبینارهای تخصصی امنیت شبکه و ذخیره‌سازی را دنبال کنید.",
        "Follow our upcoming network security and storage webinars.",
      ),
      cta: { label: t("مشاهده رویدادها", "See events"), href: "/academy/videos/webinars/" },
    },
  },

  {
    id: "about",
    type: "mega",
    cols: 4,
    label: t("درباره ما", "About"),
    icon: "fa-building",
    intro: t("ماهان شبکه جنوب؛ شریک فناوری سازمان‌ها", "Manetco: a technology partner for organizations"),
    all: { label: t("درباره ماهان شبکه جنوب", "About Manetco"), href: URL.about },
    groups: [
      {
        title: t("داستان برند", "Brand Story"),
        icon: "fa-flag",
        href: URL.about,
        items: [
          L("معرفی شرکت", "Company Profile", URL.about, false),
          L("تایم لاین", "Timeline", "/about-us/timeline/"),
        ],
      },
      {
        title: t("توانمندی‌ها و تخصص‌ها", "Capabilities"),
        icon: "fa-microchip",
        href: "/about-us/capabilities/",
        isNew: true,
        items: [
          L("امنیت شبکه و اطلاعات", "Network & Information Security", "/about-us/capabilities/network-security/"),
          L("ذخیره‌سازی و مدیریت داده", "Storage & Data Management", "/about-us/capabilities/data-storage/"),
          L("زیرساخت شبکه", "Network Infrastructure", "/about-us/capabilities/network-infrastructure/"),
          L("خدمات تخصصی", "Professional Services", "/about-us/capabilities/services/"),
        ],
      },
      {
        title: t("دستاوردها", "Achievements"),
        icon: "fa-award",
        href: "/about-us/achievements/",
        isNew: true,
        items: [
          L("گواهینامه‌ها و تأییدیه‌ها", "Certificates", "/about-us/achievements/certificates/"),
          L("افتخارات و جوایز", "Honors & Awards", "/about-us/achievements/awards/"),
        ],
      },
      {
        title: t("پروژه‌ها و تجربیات", "Projects & Experience"),
        icon: "fa-briefcase",
        href: "/about-us/projects/",
        isNew: true,
        items: [
          L("پروژه‌های امنیت شبکه", "Network Security Projects", "/about-us/projects/network-security/"),
          L("پروژه‌های ذخیره‌سازی", "Storage Projects", "/about-us/projects/storage/"),
          L("پروژه‌های زیرساخت شبکه", "Network Infrastructure Projects", "/about-us/projects/network-infrastructure/"),
        ],
      },
    ],
    feature: {
      kind: "contact",
      eyebrow: t("در تماس باشیم", "Get in touch"),
      title: t("با کارشناسان ما صحبت کنید", "Talk to our specialists"),
      cta: { label: t("فرم تماس با ما", "Contact Form"), href: URL.contact },
    },
  },

  {
    id: "contact",
    type: "dropdown",
    label: t("ارتباط با ما", "Contact"),
    icon: "fa-envelope-open-text",
    items: [
      { ...L("نقشه و مسیریابی", "Map & Directions", "/contact-us/#map", false), icon: "fa-map-location-dot" },
      { ...L("فرم تماس با ما", "Contact Form", URL.contact, false), icon: "fa-envelope" },
      { ...L("فرم استخدام", "Careers", URL.careers, false), icon: "fa-user-tie" },
    ],
  },

  { id: "consulting", type: "cta", label: t("مشاوره تخصصی", "Expert Consultation"), href: CONSULT, icon: "fa-comments" },
];

export const site = {
  name: t("ماهان شبکه جنوب", "Manetco"),
  phone: { label: t("۰۲۱-۷۸۳۷۴", "+98 21 78374"), tel: "+982178374" },
  /* Top-bar links (designer's Figma header, right side) */
  utility: [
    { label: t("پرتال مشتری", "Customer Portal"), icon: "fa-user", href: "/portal/" },
    { label: t("مقایسه محصولات", "Compare Products"), icon: "fa-code-compare", href: "/compare/" },
  ],
  /* Social + messenger links, in the client's order. Bale, Eitaa, Rubika and Aparat have no
     Font Awesome icon: shown as their name. "#" = address not known yet. */
  social: [
    { label: t("واتس‌اپ", "WhatsApp"), icon: "fa-whatsapp", href: "#" },
    { label: t("تلگرام", "Telegram"), icon: "fa-telegram", href: "https://t.me/manetco_ir" },
    { label: t("بله", "Bale"), href: "#" },
    { label: t("ایتا", "Eitaa"), href: "#" },
    { label: t("روبیکا", "Rubika"), href: "#" },
    { label: t("اینستاگرام", "Instagram"), icon: "fa-instagram", href: "https://instagram.com/manetco.ir" },
    { label: t("لینکدین", "LinkedIn"), icon: "fa-linkedin-in", href: "https://linkedin.com/company/manetco/" },
    { label: t("آپارات", "Aparat"), href: "https://www.aparat.com/manetco" },
  ] as { label: T; icon?: string; href: string }[],
};
