/**
 * Slider content. Copy is DRAFT (Persian), drawn from the live site's slider texts and the
 * Final menu sheet — replace with the Figma / client copy when it arrives.
 * Images are the client's own product renders, copied from the old-site backup.
 */

export type Cta = { label: string; href: string };
export type HeroSlide = {
  id: string; eyebrow: string; title: string; text: string; primary: Cta; secondary: Cta;
  image?: { src: string; alt: string; w: number; h: number };
  steps?: { icon: string; label: string }[];
};
export type SolutionSlide = {
  id: string; title: string; en: string; text: string; href: string;
  image: { src: string; alt: string; w: number; h: number };
  /** index into the "راهکارها" menu groups — the slide reuses its links */
  menuGroup: number;
};

export const heroSlides: HeroSlide[] = [
  {
    id: 'fortigate',
    eyebrow: 'فورتی‌نت · FortiGate',
    title: 'فایروال نسل جدید فورتی گیت',
    text: 'توان عملیاتی بالا و حفاظت یکپارچه در برابر تهدیدات، برای شبکه‌های سازمانی و دیتاسنترها.',
    primary: { label: 'مشاهده محصولات فورتی گیت', href: '/brands/فورتی-گیت-fortigate/' },
    secondary: { label: 'مشاوره تخصصی', href: '/consulting/' },
    image: { src: 'hero-fortigate', alt: 'فایروال‌های رک‌مونت فورتی گیت سری High-End', w: 600, h: 400 },
  },
  {
    id: 'sophos',
    eyebrow: 'سوفوس · Sophos XGS',
    title: 'فایروال‌های سوفوس سری XGS',
    text: 'شفافیت کامل ترافیک، حفاظت و پاسخ سریع به تهدیدات، با مدیریت ساده و متمرکز.',
    primary: { label: 'مشاهده محصولات سوفوس', href: '/brands/sophos-سوفوس/' },
    secondary: { label: 'مقایسه و انتخاب مدل', href: '/consulting/' },
    image: { src: 'hero-sophos', alt: 'فایروال سوفوس XGS 6500', w: 720, h: 366 },
  },
  {
    id: 'storage',
    eyebrow: 'سینولوژی · کیونپ',
    title: 'ذخیره‌سازی تحت شبکه برای داده‌های سازمان',
    text: 'ذخیره‌سازی متمرکز، پشتیبان‌گیری و دسترسی امن به داده‌ها با تجهیزات NAS سینولوژی و کیونپ.',
    primary: { label: 'محصولات ذخیره‌سازی', href: '/product-cat/storage/' },
    secondary: { label: 'راهکارهای ذخیره‌سازی', href: '/solutions/data-storage/' },
    image: { src: 'hero-synology', alt: 'ذخیره‌ساز رک‌مونت سینولوژی ۱۲ دیسکی', w: 500, h: 299 },
  },
  {
    id: 'services',
    eyebrow: 'خدمات تخصصی',
    title: 'از ارزیابی تا پشتیبانی، در کنار تیم فناوری شما',
    text: 'یک مسیر روشن برای هر پروژه: مشاوره، طراحی، تأمین، پیاده‌سازی، پیکربندی و پشتیبانی.',
    primary: { label: 'مشاهده خدمات', href: '/services/' },
    secondary: { label: 'درخواست مشاوره', href: '/consulting/' },
    /* Real service groups (sheet column G) instead of a stock image */
    steps: [
      { icon: 'fa-clipboard-check', label: 'مشاوره و ارزیابی نیاز' },
      { icon: 'fa-diagram-project', label: 'طراحی و معماری شبکه' },
      { icon: 'fa-truck-fast', label: 'تأمین و استقرار' },
      { icon: 'fa-plug-circle-check', label: 'پیاده‌سازی و راه‌اندازی' },
      { icon: 'fa-sliders', label: 'پیکربندی و بهینه‌سازی' },
      { icon: 'fa-headset', label: 'پشتیبانی و آموزش' },
    ],
  },
];

/* Solutions slider: the four solution families of sheet column E (Projects shown as a link) */
export const solutionSlides: SolutionSlide[] = [
  {
    id: 'network-security',
    title: 'امنیت شبکه و اطلاعات',
    en: 'Network & Information Security',
    text: 'حفاظت لایه‌به‌لایه از شبکه سازمانی، برنامه‌های وب، ایمیل و نقاط پایانی؛ با مدیریت و تحلیل متمرکز رویدادهای امنیتی.',
    href: '/solutions/network-security/',
    image: { src: 'sol-security', alt: 'تجهیزات امنیت شبکه سوفوس', w: 390, h: 310 },
    menuGroup: 0,
  },
  {
    id: 'data-storage',
    title: 'ذخیره‌سازی و مدیریت داده',
    en: 'Data Storage & Management',
    text: 'ذخیره‌سازی متمرکز و سازمانی، NAS و توسعه ظرفیت؛ همراه با مدیریت و دسترسی کنترل‌شده به داده‌ها.',
    href: '/solutions/data-storage/',
    image: { src: 'sol-storage', alt: 'ذخیره‌ساز سازمانی Dell EMC Unity XT', w: 500, h: 299 },
    menuGroup: 1,
  },
  {
    id: 'business-continuity',
    title: 'حفاظت از داده و تداوم کسب‌وکار',
    en: 'Data Protection & Business Continuity',
    text: 'پشتیبان‌گیری، بازیابی اطلاعات و بازیابی پس از بحران؛ تا خدمات و عملیات IT حتی در شرایط بحرانی ادامه پیدا کند.',
    href: '/solutions/business-continuity/',
    image: { src: 'hero-synology', alt: 'ذخیره‌ساز پشتیبان سینولوژی', w: 500, h: 299 },
    menuGroup: 2,
  },
  {
    id: 'network-infrastructure',
    title: 'زیرساخت شبکه و ارتباطات',
    en: 'Network Infrastructure',
    text: 'طراحی و توسعه زیرساخت شبکه و بهینه‌سازی عملکرد آن، متناسب با رشد سازمان.',
    href: '/solutions/network-infrastructure/',
    image: { src: 'sol-infrastructure', alt: 'شاسی فورتی گیت ۵۰۶۰ برای زیرساخت شبکه', w: 500, h: 299 },
    menuGroup: 3,
  },
];