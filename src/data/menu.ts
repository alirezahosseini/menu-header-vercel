/**
 * Manetco main navigation — single source of truth.
 *
 * Transcribed 1:1 from "Manetco Menu Architecture-1405.09.15.xlsx", sheet **Final**
 * (columns A…Q, rows 3…34). Labels are kept exactly as written in the sheet; the only
 * deviations are listed in REVIEW.md §3.
 *
 * hrefs: existing live manetco.ir URLs (from the live sitemaps) are reused verbatim so SEO
 * equity is kept; pages that do not exist yet get a proposed slug and `isNew: true`.
 */

export type NavLink = { label: string; href: string; en?: string; isNew?: boolean };
export type NavGroup = {
  title: string;
  en?: string;
  href?: string;
  isNew?: boolean;
  /** render in the same grid column as the previous group */
  stack?: boolean;
  /** grid columns this group spans (its subgroups flow into the extra column) */
  span?: number;
  items: NavLink[];
  subgroups?: NavGroup[];
};
export type Feature =
  | { kind: 'cta'; eyebrow: string; title: string; text: string; cta: { label: string; href: string } }
  | { kind: 'warranty'; eyebrow: string; title: string; text: string; action: string }
  | { kind: 'contact'; eyebrow: string; title: string; phone: { label: string; tel: string }; cta: { label: string; href: string } };
export type DropdownLink = { label: string; href: string; icon: string };

export type MenuItem =
  | { id: string; label: string; type: 'link'; href: string }
  | { id: string; label: string; type: 'cta'; href: string; icon: string }
  | { id: string; label: string; type: 'dropdown'; icon: string; items: DropdownLink[] }
  | {
      id: string;
      label: string;
      type: 'mega';
      icon: string;
      intro: string;
      /** desktop grid columns for the groups area */
      cols: 3 | 4;
      /** show English names next to items (brands / products only) */
      showEn?: boolean;
      all: { label: string; href: string };
      groups: NavGroup[];
      feature: Feature;
    };

const L = (label: string, href: string, en?: string, isNew = false): NavLink => ({ label, href, en, isNew });

/* Existing live URLs (decoded from brand / page / product-cat sitemaps) */
const URL = {
  fortigate: '/brands/فورتی-گیت-fortigate/',
  sophos: '/brands/sophos-سوفوس/',
  fortiweb: '/brands/فورتی-وب-fortiweb/',
  fortimanager: '/brands/فورتی-منیجر-forti-manager/',
  fortianalyzer: '/brands/fortianalyzer-فورتی\u200c-آنالایزر/',
  kaspersky: '/brands/کسپرسکی-kaspersky/',
  synology: '/brands/سینولوژی-synology/',
  firewallCat: '/product-cat/firewall/',
  storageCat: '/product-cat/storage/',
  antivirusCat: '/product-cat/antivirus/',
  products: '/products/',
  solutions: '/solutions/',
  guarantee: '/guarantee/',
  survey: '/survey/',
  complaints: '/complaints/',
  about: '/about-us/',
  contact: '/contact-us/',
  careers: '/استخدام-در-ماهان-شبکه/',
  blog: '/blog/',
};

export const menu: MenuItem[] = [
  /* A3 */
  { id: 'home', label: 'صفحه اصلی', type: 'link' as const, href: '/' },

  /* C3 — icon: box (image11.png) */
  {
    id: 'products',
    cols: 4,
    showEn: true,
    label: 'محصولات',
    type: 'mega' as const,
    icon: 'fa-box-open',
    intro: 'تجهیزات امنیت شبکه، ذخیره‌سازی داده و نرم‌افزارهای سازمانی از برندهای معتبر جهانی.',
    all: { label: 'همه محصولات', href: URL.products },
    groups: [
      {
        title: 'امنیت شبکه و اطلاعات',
        en: 'Network & Information Security',
        href: URL.firewallCat,
        span: 2,
        items: [
          L('فورتی گیت', URL.fortigate, 'FortiGate'),
          L('سوفوس', URL.sophos, 'Sophos'),
          L('فورتی وب', URL.fortiweb, 'FortiWeb'),
          L('فورتی میل', '/brands/fortimail/', 'FortiMail', true),
        ],
        subgroups: [
          {
            title: 'مدیریت متمرکز امنیت شبکه',
            en: 'Network Security Management',
            items: [L('فورتی منیجر', URL.fortimanager, 'FortiManager')],
          },
          {
            title: 'تحلیل و ثبت رویدادهای امنیتی',
            en: 'Security Analytics & Logging',
            items: [L('فورتی آنالایزر', URL.fortianalyzer, 'FortiAnalyzer')],
          },
        ],
      },
      {
        title: 'امنیت نقاط پایانی',
        en: 'Endpoint Security',
        href: URL.antivirusCat,
        items: [L('کسپرسکی', URL.kaspersky, 'Kaspersky')],
      },
      {
        /* C18 — top-level group with no children yet ("در مرحله تصمیم" in the earlier sheets).
           Rendered as a heading link, stacked under Endpoint Security to keep the grid balanced. */
        title: 'نرم‌افزارها و لایسنس‌ها',
        en: 'Software & Licenses',
        href: '/product-cat/software-licenses/',
        isNew: true,
        stack: true,
        items: [],
      },
      {
        title: 'ذخیره‌سازی و مدیریت داده',
        en: 'Storage & Data Management',
        href: URL.storageCat,
        items: [
          L('کیونپ', '/brands/qnap/', 'QNAP', true),
          L('سینولوژی', URL.synology, 'Synology'),
        ],
      },
    ],
    feature: {
      kind: 'cta' as const,
      eyebrow: 'انتخاب تجهیزات',
      title: 'نمی‌دانید کدام مدل مناسب سازمان شماست؟',
      text: 'کارشناسان ما بر اساس تعداد کاربر، ترافیک و نیاز امنیتی، مدل مناسب را پیشنهاد می‌دهند.',
      cta: { label: 'درخواست مشاوره تخصصی', href: '/consulting/' },
    },
  },

  /* E3 — icon: light bulb (image9.png) */
  {
    id: 'solutions',
    cols: 3,
    label: 'راهکارها',
    type: 'mega' as const,
    icon: 'fa-lightbulb',
    intro: 'راهکارهای یکپارچه برای امنیت، ذخیره‌سازی، تداوم کسب‌وکار و زیرساخت شبکه.',
    all: { label: 'همه راهکارها', href: URL.solutions },
    groups: [
      {
        title: 'امنیت شبکه و اطلاعات',
        en: 'Network & Information Security',
        href: '/solutions/network-security/',
        items: [
          L('حفاظت از شبکه سازمانی', '/solutions/network-security/enterprise-network-protection/', 'Enterprise Network Protection', true),
          L('امنیت برنامه‌های وب', '/solutions/network-security/web-application-security/', 'Web Application Security', true),
          L('امنیت ایمیل', '/solutions/network-security/email-security/', 'Email Security', true),
          L('مدیریت و تحلیل امنیت', '/solutions/network-security/security-management-analytics/', 'Security Management & Analytics', true),
          L('حفاظت از نقاط پایانی', '/solutions/network-security/endpoint-protection/', 'Endpoint Protection', true),
        ],
      },
      {
        title: 'ذخیره‌سازی و مدیریت داده',
        en: 'Data Storage & Management',
        href: '/solutions/data-storage/',
        items: [
          L('ذخیره‌سازی متمرکز اطلاعات', '/solutions/data-storage/centralized-storage/', 'Centralized Data Storage', true),
          L('ذخیره‌سازی تحت شبکه', '/solutions/data-storage/nas/', 'Network-Attached Storage (NAS)', true),
          L('ذخیره‌سازی سازمانی', '/solutions/data-storage/enterprise-storage/', 'Enterprise Storage', true),
          L('توسعه ظرفیت ذخیره‌سازی', '/solutions/data-storage/capacity-expansion/', 'Storage Capacity Expansion', true),
          L('مدیریت و دسترسی به داده‌ها', '/solutions/data-storage/data-management-access/', 'Data Management & Access', true),
        ],
      },
      {
        title: 'حفاظت از داده و تداوم کسب‌وکار',
        en: 'Data Protection & Business Continuity',
        href: '/solutions/business-continuity/',
        items: [
          L('پشتیبان‌گیری از اطلاعات', '/solutions/backup-service/', 'Data Backup'),
          L('بازیابی اطلاعات', '/solutions/business-continuity/data-recovery/', 'Data Recovery', true),
          L('بازیابی پس از بحران', '/solutions/business-continuity/disaster-recovery/', 'Disaster Recovery', true),
          L('حفاظت از داده‌های سازمانی', '/solutions/business-continuity/enterprise-data-protection/', 'Enterprise Data Protection', true),
          L('تداوم خدمات و عملیات IT', '/solutions/business-continuity/it-service-continuity/', 'IT Service & Business Continuity', true),
        ],
      },
      {
        title: 'زیرساخت شبکه و ارتباطات',
        en: 'Network Infrastructure',
        href: '/solutions/network-infrastructure/',
        items: [
          L('طراحی و توسعه زیرساخت شبکه', '/solutions/network-infrastructure/design-deployment/', 'Network Infrastructure Design & Deployment', true),
          L('بهینه‌سازی عملکرد شبکه', '/solutions/network-infrastructure/performance-optimization/', 'Network Performance Optimization', true),
        ],
      },
      {
        title: 'پروژه‌ها و مطالعات موردی',
        en: 'Projects & Case Studies',
        href: '/case-studies/',
        items: [
          L('بانکداری و خدمات مالی', '/case-studies/banking-financial-services/', 'Banking & Financial Services', true),
          L('نفت، گاز و پتروشیمی', '/case-studies/oil-gas-petrochemicals/', 'Oil, Gas & Petrochemicals', true),
          L('سلامت و درمان', '/case-studies/healthcare/', 'Healthcare', true),
          L('آموزش و دانشگاه', '/case-studies/education/', 'Education', true),
        ],
      },
    ],
    feature: {
      kind: 'cta' as const,
      eyebrow: 'شروع پروژه',
      title: 'راهکار مناسب را با هم طراحی کنیم',
      text: 'از ارزیابی وضعیت فعلی تا طراحی و استقرار، کنار تیم فناوری اطلاعات شما هستیم.',
      cta: { label: 'درخواست مشاوره تخصصی', href: '/consulting/' },
    },
  },

  /* G3 — icon: wrench (image2.png) */
  {
    id: 'services',
    cols: 3,
    label: 'خدمات تخصصی',
    type: 'mega' as const,
    icon: 'fa-wrench',
    intro: 'از ارزیابی و طراحی تا تأمین، پیاده‌سازی، پیکربندی و پشتیبانی.',
    all: { label: 'همه خدمات', href: '/services/' },
    groups: [
      {
        title: 'مشاوره و ارزیابی نیاز',
        en: 'Consulting & Needs Assessment',
        href: '/services/consulting/',
        items: [
          L('ارزیابی زیرساخت فناوری اطلاعات', '/services/consulting/it-infrastructure-assessment/', 'IT Infrastructure Assessment', true),
          L('مشاوره فنی', '/services/consulting/technical-consulting/', 'Technical Consulting', true),
          L('انتخاب تکنولوژی و راهکار', '/services/consulting/technology-selection/', 'Technology Selection', true),
          L('تحلیل نیازمندی‌ها', '/services/consulting/requirements-analysis/', 'Requirements Analysis', true),
        ],
      },
      {
        title: 'طراحی و معماری شبکه',
        en: 'Network Design & Architecture',
        href: '/services/design/',
        items: [
          L('طراحی معماری شبکه', '/services/design/network-architecture/', 'Network Architecture Design', true),
          L('طراحی معماری امنیت', '/services/design/security-architecture/', 'Security Architecture Design', true),
          L('طراحی معماری ذخیره‌سازی', '/services/design/storage-architecture/', 'Storage Architecture Design', true),
          L('برنامه‌ریزی زیرساخت', '/services/design/infrastructure-planning/', 'Infrastructure Planning', true),
        ],
      },
      {
        title: 'تأمین و استقرار',
        en: 'Procurement & Deployment',
        href: '/services/procurement/',
        items: [
          L('تأمین تجهیزات سازمانی', '/services/procurement/enterprise-equipment/', 'Enterprise IT Equipment Supply', true),
          L('تأمین نرم‌افزار و لایسنس', '/services/procurement/software-licenses/', 'Software & License Procurement', true),
          L('استقرار تجهیزات سخت‌افزاری', '/services/procurement/hardware-deployment/', 'Hardware Deployment', true),
        ],
      },
      {
        title: 'پیاده‌سازی و راه‌اندازی',
        en: 'Implementation & Commissioning',
        href: '/services/implementation/',
        items: [
          L('پیاده‌سازی شبکه', '/services/implementation/network/', 'Network Implementation', true),
          L('استقرار راهکارهای امنیتی', '/services/implementation/security/', 'Security Solution Deployment', true),
          L('استقرار راهکارهای ذخیره‌سازی', '/services/implementation/storage/', 'Storage Solution Deployment', true),
          L('یکپارچه‌سازی سیستم‌ها', '/services/implementation/system-integration/', 'System Integration', true),
        ],
      },
      {
        title: 'پیکربندی و بهینه‌سازی',
        en: 'Configuration & Optimization',
        href: '/services/configuration/',
        items: [
          L('پیکربندی شبکه', '/services/configuration/network/', 'Network Configuration', true),
          L('پیکربندی تجهیزات امنیتی', '/services/configuration/security/', 'Security Configuration', true),
          L('بهینه‌سازی عملکرد', '/services/configuration/performance/', 'Performance Optimization', true),
          L('تنظیم و بهینه‌سازی سیستم‌ها', '/services/configuration/system-tuning/', 'System Tuning', true),
          L('مقاوم سازی فایروال', '/services/configuration/firewall-hardening/', 'Firewall Hardening', true),
          L('مقاوم سازی تجهیزات شبکه', '/services/configuration/network-hardening/', 'Network Device Hardening', true),
        ],
      },
      {
        title: 'پشتیبانی و آموزش',
        en: 'Support & Training',
        href: '/services/support/',
        items: [
          L('پشتیبانی فنی', '/services/support/technical-support/', 'Technical Support', true),
          L('نگهداری پیشگیرانه', '/services/support/preventive-maintenance/', 'Preventive Maintenance', true),
          L('عیب‌یابی فنی', '/services/support/troubleshooting/', 'Troubleshooting', true),
          L('آموزش فنی', '/services/support/technical-training/', 'Technical Training', true),
        ],
      },
    ],
    feature: {
      kind: 'cta' as const,
      eyebrow: 'خدمات چرخه کامل',
      title: 'یک تیم، از ارزیابی تا پشتیبانی',
      text: 'خدمات را جداگانه یا به‌صورت یک پروژه یکپارچه دریافت کنید.',
      cta: { label: 'درخواست مشاوره تخصصی', href: '/consulting/' },
    },
  },

  /* I3 — icon: headset (image5.png) */
  {
    id: 'after-sales',
    cols: 4,
    label: 'خدمات پس از فروش',
    type: 'mega' as const,
    icon: 'fa-headset',
    intro: 'گارانتی، فریمور و مستندات، نظرسنجی و پیگیری شکایات.',
    all: { label: 'همه خدمات پس از فروش', href: '/after-sales/' },
    groups: [
      {
        title: 'گارانتی',
        href: URL.guarantee,
        items: [
          L('شرایط و ضوابط گارانتی', URL.guarantee),
          L('استعلام وضعیت گارانتی', '/guarantee/status/', undefined, true),
          L('ثبت درخواست خدمات گارانتی', '/guarantee/request/', undefined, true),
        ],
      },
      {
        title: 'مرکز دانلود',
        href: '/downloads/',
        items: [
          L('فریمور', '/downloads/firmware/', 'Firmware', true),
          L('نرم‌افزارها و ابزارهای کاربردی', '/downloads/software-tools/', undefined, true),
          L('مستندات و راهنماها', '/downloads/documents/', undefined, true),
        ],
      },
      {
        title: 'نظرسنجی',
        href: URL.survey,
        items: [
          L('نظرسنجی تجربه خرید', '/survey/purchase/', undefined, true),
          L('نظرسنجی خدمات فنی', '/survey/technical-services/', undefined, true),
        ],
      },
      {
        title: 'ثبت شکایت',
        href: URL.complaints,
        items: [
          L('ثبت شکایت جدید', URL.complaints),
          L('پیگیری شکایت', '/complaints/track/', undefined, true),
        ],
      },
    ],
    feature: {
      kind: 'warranty' as const,
      eyebrow: 'دسترسی سریع',
      title: 'استعلام وضعیت گارانتی',
      text: 'شماره سریال دستگاه را وارد کنید.',
      action: '/guarantee/status/',
    },
  },

  /* K3 — icon: graduation cap (image1.png) */
  {
    id: 'academy',
    cols: 4,
    label: 'آکادمی',
    type: 'mega' as const,
    icon: 'fa-graduation-cap',
    intro: 'مقالات، کتاب‌ها، دوره‌ها و ویدئوهای تخصصی امنیت، ذخیره‌سازی و شبکه.',
    all: { label: 'ورود به آکادمی', href: '/academy/' },
    groups: [
      {
        title: 'پایگاه دانش',
        href: '/academy/knowledge-base/',
        items: [
          L('مقالات تخصصی', URL.blog),
          L('راهنماهای فنی', '/academy/knowledge-base/guides/', undefined, true),
          L('پرسش‌های متداول (FAQ)', '/academy/knowledge-base/faq/', undefined, true),
        ],
      },
      {
        title: 'کتابخانه',
        href: '/academy/library/',
        items: [
          L('کتاب‌های تخصصی', '/academy/library/books/', undefined, true),
          L('مقالات و مستندات مرجع', '/academy/library/references/', undefined, true),
          L('منابع مطالعاتی', '/academy/library/resources/', undefined, true),
        ],
      },
      {
        title: 'منابع آموزشی',
        href: '/academy/courses/',
        items: [
          L('آموزش‌های امنیت شبکه', '/academy/courses/network-security/', undefined, true),
          L('آموزش ذخیره‌سازی و مدیریت داده', '/academy/courses/storage/', undefined, true),
          L('آموزش زیرساخت شبکه', '/academy/courses/network-infrastructure/', undefined, true),
          L('آموزش‌های ویدئویی', '/academy/courses/video/', undefined, true),
        ],
      },
      {
        title: 'فیلم های آموزشی',
        href: '/academy/videos/',
        items: [
          L('آموزش‌های ویدئویی', '/academy/videos/tutorials/', undefined, true),
          L('وبینارها و رویدادهای آموزشی', '/academy/videos/webinars/', undefined, true),
          L('ویدئوهای معرفی محصولات و راهکارها', '/academy/videos/product-intros/', undefined, true),
        ],
      },
    ],
    feature: {
      kind: 'cta' as const,
      eyebrow: 'وبینارها و رویدادها',
      title: 'از رویدادهای آموزشی جا نمانید',
      text: 'برنامه وبینارهای تخصصی امنیت شبکه و ذخیره‌سازی را دنبال کنید.',
      cta: { label: 'مشاهده رویدادها', href: '/academy/videos/webinars/' },
    },
  },

  /* M3 — icon: building (image8.png) */
  {
    id: 'about',
    cols: 4,
    label: 'درباره ما',
    type: 'mega' as const,
    icon: 'fa-building',
    intro: 'ماهان شبکه جنوب؛ تأمین‌کننده و ارائه‌دهنده راهکارهای امنیت و ذخیره‌سازی.',
    all: { label: 'درباره ماهان شبکه جنوب', href: URL.about },
    groups: [
      {
        title: 'داستان برند',
        href: URL.about,
        items: [
          L('معرفی شرکت', URL.about),
          L('تایم لاین', '/about-us/timeline/', undefined, true),
        ],
      },
      {
        title: 'توانمندی‌ها و تخصص‌ها',
        href: '/about-us/capabilities/',
        items: [
          L('امنیت شبکه و اطلاعات', '/about-us/capabilities/network-security/', undefined, true),
          L('ذخیره‌سازی و مدیریت داده', '/about-us/capabilities/data-storage/', undefined, true),
          L('زیرساخت شبکه', '/about-us/capabilities/network-infrastructure/', undefined, true),
          L('خدمات تخصصی', '/about-us/capabilities/services/', undefined, true),
        ],
      },
      {
        title: 'دستاوردها',
        href: '/about-us/achievements/',
        items: [
          L('گواهینامه‌ها و تأییدیه‌ها', '/about-us/achievements/certificates/', undefined, true),
          L('افتخارات و جوایز', '/about-us/achievements/awards/', undefined, true),
        ],
      },
      {
        title: 'پروژه‌ها و تجربیات',
        href: '/about-us/projects/',
        items: [
          L('پروژه‌های امنیت شبکه', '/about-us/projects/network-security/', undefined, true),
          L('پروژه‌های ذخیره‌سازی', '/about-us/projects/storage/', undefined, true),
          L('پروژه‌های زیرساخت شبکه', '/about-us/projects/network-infrastructure/', undefined, true),
        ],
      },
    ],
    feature: {
      kind: 'contact' as const,
      eyebrow: 'در تماس باشیم',
      title: 'با کارشناسان ماهان شبکه صحبت کنید',
      phone: { label: '۰۲۱-۷۸۳۷۴', tel: '+982****8374' },
      cta: { label: 'فرم تماس با ما', href: URL.contact },
    },
  },

  /* O3 — no children groups → simple dropdown (3 links), not a mega panel. Icon: envelope (image7.png) */
  {
    id: 'contact',
    label: 'ارتباط با ما',
    type: 'dropdown' as const,
    icon: 'fa-envelope-open-text',
    items: [
      { label: 'نقشه و مسیریابی', href: '/contact-us/#map', icon: 'fa-map-location-dot' },
      { label: 'فرم تماس با ما', href: URL.contact, icon: 'fa-envelope' },
      { label: 'فرم استخدام', href: URL.careers, icon: 'fa-user-tie' },
    ],
  },

  /* Q3 — highlighted (yellow fill, red text) in the sheet → primary CTA button */
  { id: 'consulting', label: 'مشاوره تخصصی', type: 'cta' as const, href: '/consulting/', icon: 'fa-comments' },
];

export const site: {
  name: string;
  brand: string;
  phone: { label: string; tel: string };
  social: { label: string; icon: string; href: string; solid?: boolean }[];
} = {
  name: 'ماهان شبکه جنوب',
  brand: 'Manetco',
  phone: { label: '۰۲۱-۷۸۳۷۴', tel: '+982****8374' },
  /* Social links taken from the live contact page */
  social: [
    { label: 'اینستاگرام', icon: 'fa-instagram', href: 'https://instagram.com/manetco.ir' },
    { label: 'لینکدین', icon: 'fa-linkedin-in', href: 'https://linkedin.com/company/manetco/' },
    { label: 'تلگرام', icon: 'fa-telegram', href: 'https://t.me/manetco_ir' },
    { label: 'آپارات', icon: 'fa-circle-play', solid: true, href: 'https://www.aparat.com/manetco' },
  ],
};