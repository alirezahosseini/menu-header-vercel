import imgHero from "../assets/images/hero.jpg";
import imgSecurity from "../assets/images/plate-security.jpg";
import imgAcademy from "../assets/images/plate-academy.jpg";

/** en: English title, shown under the Persian on hover inside desktop panels (client Final sheet wording where it matches). */
export type L = { t: string; en?: string; d?: string; h: string };
export type Col = { title?: string; en?: string; links: L[] };
export type Plate = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  href: string;
  img: string;
  caption: string;
};
export type Tab = {
  id: string;
  num: string;
  label: string;
  note: string;
  heading: string;
  body: string;
  cols: Col[];
  plate: Plate;
};
export type Menu = {
  id: string;
  label: string;
  en: string;
  blurb: string;
  kind: "index" | "grid";
  href?: string;
  tabs?: Tab[];
  cols?: Col[];
  paths?: { label: string; items: string[] }[];
  plate?: Plate;
  brands?: string[];
  footer?: L[];
};

export const IMG = { hero: imgHero, security: imgSecurity, academy: imgAcademy };

/* ------------------------------------------------------------------ products */

const products: Menu = {
  id: "products",
  label: "محصولات",
  en: "Products & Vendors",
  blurb: "تجهیزات و راهکارهای معتبر برای امنیت، زیرساخت و مدیریت داده سازمان.",
  kind: "index",
  brands: ["Fortinet", "Sophos", "Kaspersky", "QNAP", "Synology"],
  tabs: [
    {
      id: "network",
      num: "01",
      label: "امنیت شبکه و اطلاعات",
      note: "Network Security",
      heading: "فایروال و امنیت لایه‌های مختلف",
      body: "از کنترل ترافیک و حفاظت از برنامه‌های وب تا تحلیل رخدادها، در یک فابریک امنیتی یکپارچه.",
      cols: [
        {
          title: "Fortinet · Security Fabric",
          links: [
            { t: "FortiGate", d: "فایروال نسل جدید سازمانی", h: "/products/fortigate" },
            { t: "FortiWeb", d: "فایروال برنامه‌های وب (WAF)", h: "/products/fortiweb" },
            { t: "FortiMail", d: "امنیت ایمیل سازمانی", h: "/products/fortimail" },
            { t: "FortiAnalyzer", d: "گزارش‌گیری و تحلیل رخدادها", h: "/products/fortianalyzer" },
            { t: "FortiManager", d: "مدیریت متمرکز تجهیزات", h: "/products/fortimanager" },
          ],
        },
        {
          title: "Sophos",
          links: [
            { t: "Sophos Firewall", d: "فایروال برای سازمان‌های کوچک تا بزرگ", h: "/products/sophos-firewall" },
          ],
        },
      ],
      plate: {
        eyebrow: "Pre-sales",
        title: "انتخاب مطمئن، با مشاوره تخصصی",
        body: "نیاز سازمان خود را مطرح کنید تا کارشناسان ما راهکار و تجهیزات متناسب را پیشنهاد دهند.",
        cta: "درخواست مشاوره خرید",
        href: "/contact",
        img: imgSecurity,
        caption: "Security Fabric",
      },
    },
    {
      id: "endpoint",
      num: "02",
      label: "امنیت نقاط پایانی",
      note: "Endpoint",
      heading: "حفاظت از کلاینت و سرور",
      body: "کنترل دسترسی، ضدبدافزار و مدیریت متمرکز نقاط پایانی در سراسر سازمان.",
      cols: [
        {
          title: "Kaspersky",
          links: [
            {
              t: "Kaspersky Endpoint Security",
              d: "حفاظت سازمانی کلاینت‌ها و سرورها",
              h: "/products/kaspersky-endpoint-security",
            },
          ],
        },
      ],
      plate: {
        eyebrow: "Endpoint",
        title: "یک کنسول، برای همه دستگاه‌ها",
        body: "استقرار، به‌روزرسانی و گزارش‌گیری کلاینت‌ها و سرورها از یک نقطه واحد.",
        cta: "مشاهده راهکار امنیت کلاینت",
        href: "/solutions/endpoint-protection",
        img: imgSecurity,
        caption: "Managed Endpoints",
      },
    },
    {
      id: "storage",
      num: "03",
      label: "ذخیره‌سازی و مدیریت داده",
      note: "Storage",
      heading: "ذخیره‌سازی، پشتیبان و اشتراک",
      body: "راهکارهای NAS برای دفتر تا دیتاسنتر، با مدیریت ساده، پایدار و قابل توسعه.",
      cols: [
        {
          title: "QNAP",
          links: [
            { t: "QNAP NAS", d: "ذخیره‌ساز تحت شبکه برای دفتر تا دیتاسنتر", h: "/products/qnap-nas" },
          ],
        },
        {
          title: "Synology",
          links: [
            { t: "Synology NAS", d: "ذخیره‌سازی، پشتیبان‌گیری و اشتراک فایل", h: "/products/synology-nas" },
          ],
        },
      ],
      plate: {
        eyebrow: "Data",
        title: "داده‌های سازمان، همیشه در دسترس",
        body: "از اشتراک فایل و پشتیبان‌گیری خودکار تا بازیابی سریع پس از حادثه.",
        cta: "بررسی راهکارهای ذخیره‌سازی",
        href: "/solutions/nas",
        img: imgAcademy,
        caption: "Always Available",
      },
    },
    {
      id: "license",
      num: "04",
      label: "نرم‌افزار و لایسنس",
      note: "Licensing",
      heading: "تمدید و فعال‌سازی",
      body: "پیگیری لایسنس‌های FortiGuard، Sophos و Kaspersky و بررسی اصالت و تاریخ انقضا.",
      cols: [
        {
          title: "لایسنس و اشتراک",
          en: "Licenses",
          links: [
            { t: "تمدید لایسنس", en: "License Renewal", d: "FortiGuard، Sophos و Kaspersky", h: "/products/licenses" },
            { t: "استعلام اصالت لایسنس", en: "License Authenticity Check", d: "بررسی وضعیت و تاریخ انقضا", h: "/support/license-check" },
          ],
        },
      ],
      plate: {
        eyebrow: "Renewal",
        title: "هیچ لایسنسی بدون تمدید نمی‌ماند",
        body: "یادآوری پیش از انقضا، استعلام سریع وضعیت و فعال‌سازی در کمترین زمان.",
        cta: "استعلام وضعیت لایسنس",
        href: "/support/license-check",
        img: imgSecurity,
        caption: "License Status",
      },
    },
  ],
};

/* ----------------------------------------------------------------- solutions */

const solutions: Menu = {
  id: "solutions",
  label: "راهکارها",
  en: "Solutions",
  blurb: "مسیرهای تخصصی برای پاسخ به نیازهای فناوری سازمان شما.",
  kind: "grid",
  cols: [
    {
      title: "امنیت شبکه و اطلاعات",
      en: "Network & Information Security",
      links: [
        { t: "حفاظت از شبکه سازمانی", en: "Enterprise Network Protection", h: "/solutions/network-security" },
        { t: "امنیت برنامه‌های وب", en: "Web Application Security", h: "/solutions/web-application-security" },
        { t: "امنیت ایمیل", en: "Email Security", h: "/solutions/email-security" },
        { t: "مدیریت و تحلیل امنیت", en: "Security Management & Analytics", h: "/solutions/security-management" },
        { t: "حفاظت از نقاط پایانی", en: "Endpoint Protection", h: "/solutions/endpoint-protection" },
      ],
    },
    {
      title: "ذخیره‌سازی و مدیریت داده",
      en: "Data Storage & Management",
      links: [
        { t: "ذخیره‌سازی متمرکز (NAS)", en: "Centralized Data Storage (NAS)", h: "/solutions/nas" },
        { t: "ذخیره‌سازی سازمانی", en: "Enterprise Storage", h: "/solutions/enterprise-storage" },
        { t: "توسعه ظرفیت ذخیره‌سازی", en: "Storage Capacity Expansion", h: "/solutions/storage-expansion" },
        { t: "مدیریت و دسترسی به داده", en: "Data Management & Access", h: "/solutions/data-management" },
      ],
    },
    {
      title: "حفاظت داده و تداوم کسب‌وکار",
      en: "Data Protection & Business Continuity",
      links: [
        { t: "پشتیبان‌گیری از اطلاعات", en: "Data Backup", h: "/solutions/backup" },
        { t: "بازیابی اطلاعات", en: "Data Recovery", h: "/solutions/data-recovery" },
        { t: "بازیابی پس از بحران (DR)", en: "Disaster Recovery", h: "/solutions/disaster-recovery" },
        { t: "تداوم خدمات IT", en: "IT Service & Business Continuity", h: "/solutions/business-continuity" },
      ],
    },
    {
      title: "زیرساخت شبکه",
      en: "Network Infrastructure",
      links: [
        { t: "طراحی و توسعه زیرساخت", en: "Network Infrastructure Design & Deployment", h: "/solutions/infrastructure" },
        { t: "بهینه‌سازی عملکرد شبکه", en: "Network Performance Optimization", h: "/solutions/network-performance" },
      ],
    },
  ],
  paths: [
    { label: "بر اساس اندازه سازمان", items: ["کسب‌وکار کوچک و متوسط", "سازمان بزرگ"] },
    { label: "بر اساس اکوسیستم برند", items: ["Fortinet Security Fabric", "Sophos", "Synology و QNAP"] },
  ],
  plate: {
    eyebrow: "Assessment",
    title: "کدام مسیر برای سازمان شماست؟",
    body: "در یک جلسه کوتاه، وضعیت فعلی زیرساخت را می‌سننجیم و مسیر پیاده‌سازی را اولویت‌بندی می‌کنیم.",
    cta: "درخواست ارزیابی",
    href: "/contact",
    img: imgHero,
    caption: "Enterprise Infrastructure",
  },
};

/* ------------------------------------------------------------------ services */

const services: Menu = {
  id: "services",
  label: "خدمات",
  en: "Services",
  blurb: "از شناخت نیاز تا اجرا، پشتیبانی و توسعه زیرساخت.",
  kind: "grid",
  cols: [
    {
      title: "از مشاوره تا راه‌اندازی",
      en: "From Consulting to Commissioning",
      links: [
        { t: "مشاوره و نیازسنجی", en: "Consulting & Needs Assessment", h: "/services/consulting" },
        { t: "طراحی معماری شبکه", en: "Network Architecture Design", h: "/services/network-design" },
        { t: "تأمین تجهیزات", en: "Enterprise IT Equipment Supply", h: "/services/procurement" },
        { t: "پیاده‌سازی و راه‌اندازی", en: "Implementation & Commissioning", h: "/services/deployment" },
        { t: "پیکربندی و بهینه‌سازی", en: "Configuration & Optimization", h: "/services/optimization" },
      ],
    },
    {
      title: "پشتیبانی و پس از فروش",
      en: "Support & After-Sales",
      links: [
        { t: "پشتیبانی فنی و آموزش", en: "Support & Training", h: "/services/support" },
        { t: "گارانتی و استعلام سریال", en: "Warranty Status Inquiry", h: "/support/warranty" },
        { t: "مرکز دانلود و فرم‌ور", en: "Download Center", h: "/downloads" },
        { t: "ثبت شکایت", en: "Complaints", h: "/contact/complaint" },
        { t: "نظرسنجی مشتریان", en: "Surveys", h: "/contact/feedback" },
      ],
    },
  ],
  paths: [
    { label: "شروع سریع", items: ["ثبت تیکت", "استعلام گارانتی", "مرکز دانلود"] },
  ],
  plate: {
    eyebrow: "Support",
    title: "در کنار شما هستیم",
    body: "برای پیگیری درخواست یا دریافت راهنمایی فنی با تیم پشتیبانی در ارتباط باشید.",
    cta: "ثبت تیکت",
    href: "/support/tickets",
    img: imgAcademy,
    caption: "Technical Support",
  },
};

/* ------------------------------------------------------------------- academy */

const academy: Menu = {
  id: "academy",
  label: "آکادمی",
  en: "Learn with Manetco",
  blurb: "دانش فنی را به تصمیم و عملکرد بهتر تبدیل کنید.",
  kind: "index",
  footer: [
    { t: "مجله مانت", h: "/blog" },
    { t: "منابع آموزشی", h: "/academy/resources" },
    { t: "کتابخانه تخصصی", h: "/academy/library" },
  ],
  tabs: [
    {
      id: "knowledge",
      num: "01",
      label: "پایگاه دانش",
      note: "Knowledge Base",
      heading: "دانش فنی، دقیق و قابل اجرا",
      body: "راهنماهای کاربردی برای شناخت فناوری‌ها، حل مسئله‌های رایج و انتخاب آگاهانه‌تر.",
      cols: [
        {
          title: "پاسخ‌ها و راهنماها",
          en: "Knowledge Base",
          links: [
            { t: "راهنماهای فنی", en: "Technical Guides", h: "/academy/knowledge-base" },
            { t: "پرسش‌های متداول", en: "FAQ", h: "/academy/knowledge-base" },
            { t: "عیب‌یابی رایج", en: "Troubleshooting", h: "/academy/knowledge-base" },
          ],
        },
      ],
      plate: {
        eyebrow: "Knowledge",
        title: "پاسخ، پیش از تماس بعدی",
        body: "جست‌وجو در پرسش‌های پرتکرار و راهنمای گام‌به‌گام عیب‌یابی تجهیزات.",
        cta: "ورود به پایگاه دانش",
        href: "/academy/knowledge-base",
        img: imgAcademy,
        caption: "Learn · Explore · Apply",
      },
    },
    {
      id: "videos",
      num: "02",
      label: "ویدئوهای آموزشی",
      note: "Video",
      heading: "یادگیری، قدم‌به‌قدم",
      body: "آموزش‌های تصویری برای آشنایی با محصولات، پیکربندی و نگهداری زیرساخت.",
      cols: [
        {
          title: "سری آموزشی",
          en: "Training Videos",
          links: [
            { t: "آموزش نصب", en: "Installation Tutorials", h: "/academy/videos" },
            { t: "آموزش پیکربندی", en: "Configuration Tutorials", h: "/academy/videos" },
            { t: "آموزش نگهداری", en: "Maintenance Tutorials", h: "/academy/videos" },
          ],
        },
      ],
      plate: {
        eyebrow: "Video",
        title: "از جعبه تا بهره‌برداری",
        body: "نصب، راه‌اندازی و پیکربندی تجهیزات را در چند دقیبه ببینید.",
        cta: "مشاهده ویدئوها",
        href: "/academy/videos",
        img: imgAcademy,
        caption: "Step by Step",
      },
    },
    {
      id: "resources",
      num: "03",
      label: "منابع و مستندات",
      note: "Resources",
      heading: "منابع درست، در دسترس شما",
      body: "مستندات و اطلاعات فنی محصولات را برای بررسی، مقایسه و پیاده‌سازی پیدا کنید.",
      cols: [
        {
          title: "مستندات",
          en: "Learning Resources",
          links: [
            { t: "راهنمای محصولات", en: "Product Guides", h: "/academy/resources" },
            { t: "دیتاشیت‌ها", en: "Datasheets", h: "/academy/resources" },
            { t: "مستندات فنی", en: "Reference Documents", h: "/academy/resources" },
          ],
        },
      ],
      plate: {
        eyebrow: "Documents",
        title: "پیش از خرید، مشخصات را بخوانید",
        body: "دیتاشیت، راهنمای نصب و برگه‌های فنی محصولات در یک جا.",
        cta: "مرور منابع آموزشی",
        href: "/academy/resources",
        img: imgAcademy,
        caption: "Datasheets · Guides",
      },
    },
    {
      id: "library",
      num: "04",
      label: "کتابخانه تخصصی",
      note: "Library",
      heading: "فراتر از پاسخ‌های روزمره",
      body: "مجموعه‌ای از مطالب تخصصی برای توسعه دانش در امنیت، شبکه و مدیریت داده.",
      cols: [
        {
          title: "مطالعه",
          en: "Library",
          links: [
            { t: "مقاله‌های تخصصی", en: "Articles", h: "/academy/library" },
            { t: "بررسی مقایسه‌ای", en: "Comparative Reviews", h: "/academy/library" },
            { t: "مطالعه بیشتر", en: "Reading Resources", h: "/academy/library" },
          ],
        },
      ],
      plate: {
        eyebrow: "Library",
        title: "عمق بیشتر، تصمیم روشن‌تر",
        body: "مجموعه مقاله‌ها و بررسی‌های فنی برای تیم‌های IT و تصمیم‌گیران.",
        cta: "ورود به کتابخانه",
        href: "/academy/library",
        img: imgHero,
        caption: "Deep Reading",
      },
    },
    {
      id: "blog",
      num: "05",
      label: "مجله مانت",
      note: "Magazine",
      heading: "نگاهی تازه به دنیای فناوری",
      body: "خبرها، دیدگاه‌ها و تحلیل‌هایی درباره فناوری‌های سازمانی و روندهای صنعت.",
      cols: [
        {
          title: "مجله",
          en: "Manetco Magazine",
          links: [
            { t: "آخرین مطالب", en: "Latest Posts", h: "/blog" },
            { t: "تحلیل‌های تخصصی", en: "Expert Analysis", h: "/blog" },
            { t: "اخبار فناوری", en: "Technology News", h: "/blog" },
          ],
        },
      ],
      plate: {
        eyebrow: "Magazine",
        title: "آنچه در صنعت می‌گذرد",
        body: "تحلیل روندهای امنیت، شبکه و ذخیره‌سازی سازمانی، به زبان ساده.",
        cta: "مطالعه مجله",
        href: "/blog",
        img: imgHero,
        caption: "News · Insight",
      },
    },
  ],
};

/* --------------------------------------------------------------------- about */

const about: Menu = {
  id: "about",
  label: "درباره ما",
  en: "Get to know Manetco",
  blurb: "با تیم، تخصص و رویکرد ما بیشتر آشنا شوید.",
  kind: "index",
  footer: [
    { t: "توانمندی‌ها", h: "/about/capabilities" },
    { t: "دستاوردها", h: "/about/achievements" },
    { t: "فرصت‌های همکاری", h: "/careers" },
  ],
  tabs: [
    {
      id: "story",
      num: "01",
      label: "داستان مانت",
      note: "Our Story",
      heading: "فناوری باید به کسب‌وکار اطمینان بدهد",
      body: "با شناخت نیاز واقعی سازمان‌ها، مسیرهایی برای ساخت زیرساخت امن، پایدار و قابل اتکا طراحی می‌کنیم.",
      cols: [
        {
          title: "نگاه ما",
          en: "Brand Story",
          links: [
            { t: "نگاه و ارزش‌ها", en: "Vision & Values", h: "/about" },
            { t: "مسیر ما", en: "Timeline", h: "/about" },
            { t: "داستان مانت", en: "Company Profile", h: "/about" },
          ],
        },
      ],
      plate: {
        eyebrow: "Since 2004",
        title: "سال‌ها تجربه، در کنار شما",
        body: "از یک تیم فنی کوچک تا شریک زیرساخت سازمان‌های بزرگ جنوب کشور.",
        cta: "داستان ما را بخوانید",
        href: "/about",
        img: imgHero,
        caption: "People · Expertise · Trust",
      },
    },
    {
      id: "capabilities",
      num: "02",
      label: "تخصص و توانمندی‌ها",
      note: "Capabilities",
      heading: "تخصصی که به راهکار تبدیل می‌شود",
      body: "با تکیه بر دانش فنی و همکاری با اکوسیستم برندهای معتبر، راهکارهای متناسب با نیاز سازمان ارائه می‌کنیم.",
      cols: [
        {
          title: "توانمندی",
          en: "Capabilities",
          links: [
            { t: "تخصص‌های فنی", en: "Technical Expertise", h: "/about/capabilities" },
            { t: "همکاری با برندها", en: "Brand Partnerships", h: "/about/capabilities" },
            { t: "اکوسیستم فناوری", en: "Technology Ecosystem", h: "/about/capabilities" },
          ],
        },
      ],
      plate: {
        eyebrow: "Capabilities",
        title: "مهندسی، پیش از فروش",
        body: "تیم فنی ما پیش از پیشنهاد، معماری و ظرفیت مورد نیاز را بررسی می‌کند.",
        cta: "آشنایی با توانمندی‌ها",
        href: "/about/capabilities",
        img: imgSecurity,
        caption: "Engineering First",
      },
    },
    {
      id: "achievements",
      num: "03",
      label: "دستاوردها",
      note: "Achievements",
      heading: "اعتماد، حاصل کار دقیق و پیوسته",
      body: "با دستاوردها، گواهی‌ها و مسیر همکاری‌های مانت آشنا شوید.",
      cols: [
        {
          title: "کارنامه",
          en: "Achievements",
          links: [
            { t: "گواهی‌ها و افتخارها", en: "Certificates & Awards", h: "/about/achievements" },
            { t: "نمایندگی‌ها", en: "Authorized Partnerships", h: "/about/achievements" },
            { t: "همکاری‌های ما", en: "Projects & Experience", h: "/about/achievements" },
          ],
        },
      ],
      plate: {
        eyebrow: "Recognition",
        title: "گواهی‌هایی که تعهد ما را ثبت می‌کند",
        body: "نمایندگی رسمی برندها و پروژه‌های اجراشده در بخش‌های دولتی و خصوصی.",
        cta: "مشاهده دستاوردها",
        href: "/about/achievements",
        img: imgSecurity,
        caption: "Certified Partner",
      },
    },
    {
      id: "careers",
      num: "04",
      label: "فرصت‌های همکاری",
      note: "Careers",
      heading: "جای شما در مسیر رشد ما",
      body: "اگر به فناوری، یادگیری و حل مسئله علاقه‌مندید، فرصت‌های همکاری با مانت را ببینید.",
      cols: [
        {
          title: "به ما بپیوندید",
          en: "Careers",
          links: [
            { t: "فرصت‌های شغلی", en: "Job Openings", h: "/careers" },
            { t: "ارسال درخواست همکاری", en: "Apply to Join", h: "/careers" },
            { t: "فرهنگ سازمانی", en: "Company Culture", h: "/careers" },
          ],
        },
      ],
      plate: {
        eyebrow: "Careers",
        title: "کنار آدم‌های دقیق، یاد می‌گیرید",
        body: "تیم‌های فنی و پروژه‌ای که در آن‌ها مسئولیت واقعی می‌گیرید.",
        cta: "مشاهده فرصت‌های شغلی",
        href: "/careers",
        img: imgAcademy,
        caption: "Join the Team",
      },
    },
  ],
};

export const MENUS: Menu[] = [
  products,
  solutions,
  services,
  academy,
  about,
  { id: "contact", label: "تماس با ما", en: "Contact", blurb: "", kind: "grid", href: "/contact" },
];

export type SearchResult = L & { group: string };

function walk(): SearchResult[] {
  const out: SearchResult[] = [];
  for (const m of MENUS) {
    const group = m.label;
    if (m.tabs) for (const t of m.tabs) for (const c of t.cols) for (const l of c.links) out.push({ ...l, group: `${group} · ${t.label}` });
    if (m.cols) for (const c of m.cols) for (const l of c.links) out.push({ ...l, group: `${group} · ${c.title ?? ""}` });
    if (m.footer) for (const l of m.footer) out.push({ ...l, group });
  }
  return out;
}

export const ALL_LINKS = walk();

export function search(q: string): SearchResult[] {
  const term = q.trim().toLocaleLowerCase("fa");
  if (!term) return [];
  return ALL_LINKS.filter((x) => `${x.t} ${x.d ?? ""} ${x.group}`.toLocaleLowerCase("fa").includes(term)).slice(0, 8);
}

export function groupsOf(m: Menu): { title?: string; links: L[] }[] {
  if (m.tabs) return m.tabs.map((t) => ({ title: t.label, links: t.cols.flatMap((c) => c.links) }));
  if (m.cols) return m.cols.map((c) => ({ title: c.title, links: c.links }));
  return [];
}
