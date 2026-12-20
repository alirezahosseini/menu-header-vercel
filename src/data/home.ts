/**
 * Home page content: the client's "Home Page" sheet (Manetco Menu Architecture 1405.09.15) and
 * our structured version («ساختار صفحه اصلی», Site Architecture 1405.09.29).
 * Sheet copy is used verbatim where it exists. Everything else is neutral placeholder copy;
 * numbers, years, projects and map points are samples and are labelled «نمونه» in the UI.
 */
import type { T } from "../i18n";
import { products as P } from "./menu";

const t = (fa: string, en: string): T => ({ fa, en });

export const CONSULT = "/consulting/";

/* Shared section strings */
export const sample = t("نمونه", "Sample");

/* ---------------- §2 Value Proposition ---------------- */
export const values = {
  eyebrow: t("ارزش پیشنهادی", "Our value"),
  title: t("همراه مطمئن زیرساخت امن سازمان شما", "A reliable partner for your secure infrastructure"),
  items: [
    { icon: "fa-certificate", title: t("تأمین اصل با گارانتی معتبر", "Genuine supply with valid warranty"), text: t("تجهیزات و لایسنس‌ها از مسیر رسمی و با گارانتی معتبر تأمین می‌شود.", "Equipment and licences come through official channels with a valid warranty.") },
    { icon: "fa-user-shield", title: t("تیم فنی متخصص", "Expert technical team"), text: t("مهندسان دارای گواهینامه، از انتخاب تجهیزات تا پیکربندی کنار شما هستند.", "Certified engineers help from product selection to configuration.") },
    { icon: "fa-headset", title: t("پشتیبانی پس از فروش", "After-sales support"), text: t("پشتیبانی فنی، گارانتی و به‌روزرسانی در طول عمر تجهیزات.", "Technical support, warranty and updates for the life of your equipment.") },
    { icon: "fa-truck-fast", title: t("توزیع در سراسر کشور", "Nationwide distribution"), text: t("ارسال و تحویل تجهیزات به سازمان‌ها در شهرهای مختلف کشور.", "Delivery to organisations in cities across the country.") },
  ],
  /* The sheet leaves two options open: «نقشه تعاملی توزیع ؟» and «تایم لاین ؟» */
  options: {
    label: t("گزینه‌های در حال بررسی برای این بخش", "Options under review for this section"),
    map: { tag: t("گزینه الف", "Option A"), title: t("نقشه تعاملی توزیع", "Interactive distribution map") },
    timeline: { tag: t("گزینه ب", "Option B"), title: t("تایم لاین", "Timeline") },
  },
};

/** Sample distribution points (lon, lat): positions only, not confirmed offices */
export const mapPoints = [
  { id: "thr", name: t("تهران", "Tehran"), lon: 51.39, lat: 35.69, kind: t("دفتر مرکزی و انبار", "Head office & warehouse"), hub: true },
  { id: "mhd", name: t("مشهد", "Mashhad"), lon: 59.6, lat: 36.3, kind: t("نماینده فروش", "Sales partner") },
  { id: "tbz", name: t("تبریز", "Tabriz"), lon: 46.29, lat: 38.08, kind: t("نماینده فروش", "Sales partner") },
  { id: "isf", name: t("اصفهان", "Isfahan"), lon: 51.67, lat: 32.65, kind: t("نماینده فروش و پشتیبانی", "Sales & support partner") },
  { id: "shz", name: t("شیراز", "Shiraz"), lon: 52.53, lat: 29.59, kind: t("نماینده فروش", "Sales partner") },
  { id: "ahv", name: t("اهواز", "Ahvaz"), lon: 48.67, lat: 31.32, kind: t("پشتیبانی صنایع نفت و گاز", "Oil & gas support") },
  { id: "bnd", name: t("بندرعباس", "Bandar Abbas"), lon: 56.27, lat: 27.18, kind: t("نماینده فروش", "Sales partner") },
  { id: "krm", name: t("کرمان", "Kerman"), lon: 57.08, lat: 30.28, kind: t("نماینده فروش", "Sales partner") },
  { id: "rst", name: t("رشت", "Rasht"), lon: 49.58, lat: 37.28, kind: t("نماینده فروش", "Sales partner") },
];

/** Sample milestones: years and events are placeholders for the real company history */
export const timeline = [
  { year: t("۱۳۸۵", "2006"), title: t("آغاز فعالیت", "Company founded"), text: t("شروع تأمین تجهیزات شبکه برای سازمان‌ها.", "Started supplying network equipment to organisations.") },
  { year: t("۱۳۹۰", "2011"), title: t("همکاری با برندهای امنیت شبکه", "Network security vendors"), text: t("تأمین فایروال و راهکارهای امنیت شبکه.", "Firewalls and network security solutions.") },
  { year: t("۱۳۹۵", "2016"), title: t("ذخیره‌سازی و مدیریت داده", "Storage & data"), text: t("افزودن ذخیره‌سازهای تحت شبکه و راهکارهای پشتیبان‌گیری.", "Added network storage and backup solutions.") },
  { year: t("۱۴۰۰", "2021"), title: t("خدمات تخصصی", "Professional services"), text: t("مشاوره، طراحی، پیاده‌سازی و پشتیبانی فنی.", "Consulting, design, implementation and support.") },
  { year: t("۱۴۰۵", "2026"), title: t("توزیع سراسری", "Nationwide distribution"), text: t("ارسال و پشتیبانی در شهرهای مختلف کشور.", "Delivery and support across the country.") },
];

/* ---------------- §3 Problem-Based Solutions ---------------- */
export type Challenge = { text: T; solution: { title: T; href: string; text: T }; products: (keyof typeof P)[] };
export type ProblemDomain = { id: string; icon: string; label: T; question: T; challenges: Challenge[] };

const S = (fa: string, en: string, href: string, tfa: string, ten: string) => ({ title: t(fa, en), href, text: t(tfa, ten) });

export const problems = {
  eyebrow: t("راهکارهای مانتکو", "Manetco solutions"),
  title: t("مسئله اصلی سازمان شما چیست؟", "What is your organisation's main challenge?"),
  text: t(
    "مسئله خود را انتخاب کنید تا راهکارهای متناسب با آن را بررسی کنیم.",
    "Choose your challenge and we'll look at the solutions that fit it.",
  ),
  suggested: t("راهکار پیشنهادی", "Suggested solution"),
  related: t("محصولات مرتبط", "Related products"),
  viewSolution: t("مشاهده راهکار", "View solution"),
  cta: t("نیاز به مشاوره دارم", "I need advice"),
  domains: [
    {
      id: "security",
      icon: "fa-shield-halved",
      label: t("امنیت شبکه", "Network security"),
      question: t("در حوزه امنیت شبکه چه چالشی دارید؟", "What is your network security challenge?"),
      challenges: [
        {
          text: t("امنیت ایمیل‌های سازمانی و ارتباطات قابل اطمینان نیست.", "Company email and communications aren't secure enough."),
          solution: S("امنیت ایمیل", "Email Security", "/solutions/network-security/email-security/", "فیلتر هرزنامه، فیشینگ و بدافزار پیش از رسیدن به صندوق کاربران.", "Stop spam, phishing and malware before they reach users' inboxes."),
          products: ["fortimail"],
        },
        {
          text: t("نگران نفوذ و حمله به شبکه سازمان هستیم.", "We're worried about intrusions and attacks on our network."),
          solution: S("حفاظت از شبکه سازمانی", "Enterprise Network Protection", "/solutions/network-security/enterprise-network-protection/", "فایروال نسل جدید و کنترل ترافیک، از شعب کوچک تا دیتاسنتر.", "Next-generation firewalls and traffic control, from branch to data centre."),
          products: ["fortigate", "sophos"],
        },
        {
          text: t("سامانه‌های تحت وب ما در برابر حمله آسیب‌پذیرند.", "Our web applications are exposed to attacks."),
          solution: S("امنیت برنامه‌های وب", "Web Application Security", "/solutions/network-security/web-application-security/", "حفاظت از وب‌سایت‌ها و سامانه‌ها در برابر حملات لایه کاربرد.", "Protect websites and web apps against application-layer attacks."),
          products: ["fortiweb"],
        },
        {
          text: t("رویدادهای امنیتی را متمرکز نمی‌بینیم و تحلیل نمی‌کنیم.", "We can't see or analyse security events in one place."),
          solution: S("مدیریت و تحلیل امنیت", "Security Management & Analytics", "/solutions/network-security/security-management-analytics/", "مدیریت متمرکز تجهیزات و تحلیل گزارش‌های امنیتی.", "Central device management and security log analysis."),
          products: ["fortimanager", "fortianalyzer"],
        },
        {
          text: t("سیستم‌های کاربران در برابر بدافزار و باج‌افزار محافظت نمی‌شوند.", "User devices aren't protected against malware and ransomware."),
          solution: S("حفاظت از نقاط پایانی", "Endpoint Protection", "/solutions/network-security/endpoint-protection/", "آنتی‌ویروس و کنترل نقاط پایانی با مدیریت متمرکز.", "Endpoint protection and control with central management."),
          products: ["kaspersky"],
        },
      ],
    },
    {
      id: "storage",
      icon: "fa-database",
      label: t("ذخیره‌سازی و مدیریت داده", "Storage & data management"),
      question: t("در حوزه ذخیره‌سازی و مدیریت داده چه چالشی دارید؟", "What is your storage and data challenge?"),
      challenges: [
        {
          text: t("فضای ذخیره‌سازی سازمان رو به اتمام است.", "We're running out of storage space."),
          solution: S("توسعه ظرفیت ذخیره‌سازی", "Storage Capacity Expansion", "/solutions/data-storage/capacity-expansion/", "افزایش ظرفیت بدون توقف خدمات و با امکان توسعه در آینده.", "Add capacity without downtime, with room to grow."),
          products: ["synology", "qnap"],
        },
        {
          text: t("داده‌های سازمان در سیستم‌های مختلف پراکنده است.", "Our data is scattered across different systems."),
          solution: S("ذخیره‌سازی متمرکز اطلاعات", "Centralized Data Storage", "/solutions/data-storage/centralized-storage/", "یک محل امن و مدیریت‌پذیر برای داده‌های همه واحدها.", "One secure, manageable place for every team's data."),
          products: ["synology", "qnap"],
        },
        {
          text: t("از داده‌ها نسخه پشتیبان منظم و قابل اطمینان نداریم.", "We don't have regular, reliable backups."),
          solution: S("پشتیبان‌گیری از اطلاعات", "Data Backup", "/solutions/backup-service/", "پشتیبان‌گیری خودکار و زمان‌بندی‌شده با نسخه‌های جداگانه.", "Automatic, scheduled backups with separate copies."),
          products: ["synology"],
        },
        {
          text: t("اگر داده‌ای از دست برود، راهی برای بازیابی سریع نداریم.", "If data is lost, we can't recover it quickly."),
          solution: S("بازیابی اطلاعات", "Data Recovery", "/solutions/business-continuity/data-recovery/", "بازیابی سریع فایل‌ها و سیستم‌ها از نسخه پشتیبان.", "Fast restore of files and systems from backup."),
          products: ["synology", "qnap"],
        },
        {
          text: t("برای شرایط بحران و توقف خدمات برنامه‌ای نداریم.", "We have no plan for disasters or service outages."),
          solution: S("بازیابی پس از بحران", "Disaster Recovery", "/solutions/business-continuity/disaster-recovery/", "طرح تداوم خدمات و نسخه پشتیبان در محل جداگانه.", "A continuity plan with off-site copies."),
          products: ["synology", "qnap"],
        },
      ],
    },
    {
      id: "infrastructure",
      icon: "fa-network-wired",
      label: t("زیرساخت شبکه", "Network infrastructure"),
      question: t("در حوزه زیرساخت شبکه چه چالشی دارید؟", "What is your network infrastructure challenge?"),
      challenges: [
        {
          text: t("شبکه سازمان کند است و پایداری کافی ندارد.", "Our network is slow and not stable enough."),
          solution: S("بهینه‌سازی عملکرد شبکه", "Network Performance Optimization", "/solutions/network-infrastructure/performance-optimization/", "شناسایی گلوگاه‌ها و بهبود سرعت و پایداری شبکه.", "Find bottlenecks and improve speed and stability."),
          products: ["fortigate"],
        },
        {
          text: t("برای توسعه یا راه‌اندازی شبکه جدید به طراحی اصولی نیاز داریم.", "We need a proper design to expand or build a network."),
          solution: S("طراحی و توسعه زیرساخت شبکه", "Network Infrastructure Design & Deployment", "/solutions/network-infrastructure/design-deployment/", "طراحی، تأمین و راه‌اندازی شبکه متناسب با نیاز امروز و آینده.", "Design, supply and roll out a network sized for today and tomorrow."),
          products: ["fortigate", "sophos"],
        },
        {
          text: t("تصویر روشنی از وضعیت فعلی شبکه و نقاط ضعف آن نداریم.", "We don't have a clear picture of our current network and its weak points."),
          solution: S("ارزیابی زیرساخت فناوری اطلاعات", "IT Infrastructure Assessment", "/services/consulting/it-infrastructure-assessment/", "بررسی وضعیت فعلی و ارائه گزارش و نقشه راه بهبود.", "Review the current state and get a report with an improvement roadmap."),
          products: [],
        },
      ],
    },
  ] satisfies ProblemDomain[],
};

/* ---------------- §4 Products & Technologies ---------------- */
export type CatalogItem = { id: string; brand: string; brandLabel: T; model: string; desc: T; image?: string; tags: string };

const brands = {
  fortigate: t("فورتی گیت", "FortiGate"),
  fortinet: t("فورتی‌نت", "Fortinet"),
  sophos: t("سوفوس", "Sophos"),
  kaspersky: t("کسپرسکی", "Kaspersky"),
  synology: t("سینولوژی", "Synology"),
  qnap: t("کیونپ", "QNAP"),
  offlineguard: t("آفلاین گارد", "OfflineGuard"),
};

const C = (id: string, brand: keyof typeof brands, model: string, fa: string, en: string, image?: string, tags = ""): CatalogItem => ({
  id, brand, brandLabel: brands[brand], model, desc: t(fa, en), image, tags,
});

export const catalog = {
  title: t("محصولات و تکنولوژی‌های مانتکو", "Manetco products & technologies"),
  search: t("جستجوی نام محصول، برند، مدل یا ...", "Search product name, brand, model or ..."),
  searchLabel: t("جستجوی محصولات", "Search products"),
  compare: t("مقایسه محصولات", "Compare products"),
  all: t("همه محصولات", "All products"),
  filterLabel: t("فیلتر بر اساس برند", "Filter by brand"),
  inquiry: t("استعلام محصول", "Product inquiry"),
  details: t("مشاهده محصول", "View product"),
  none: t("محصولی با این مشخصات پیدا نشد.", "No products match your search."),
  noneHint: t("نام محصول را برای ما بفرستید تا استعلام کنیم.", "Send us the product name and we'll check it for you."),
  count: (n: string): T => t(`${n} محصول`, `${n} products`),
  note: t("مدل‌ها نمونه هستند و از فهرست محصولات سایت به‌روز می‌شوند.", "Models are examples; the list will come from the live catalogue."),
  brands,
  items: [
    C("fg-40f", "fortigate", "FortiGate 40F", "فایروال نسل جدید برای دفاتر کوچک", "NGFW for small offices", P.fortigate.image, "firewall فایروال"),
    C("fg-100f", "fortigate", "FortiGate 100F", "فایروال نسل جدید برای سازمان‌های متوسط", "NGFW for mid-size organisations", P.fortigate.image, "firewall فایروال"),
    C("fg-600f", "fortigate", "FortiGate 600F", "فایروال نسل جدید برای دیتاسنتر و ستاد", "NGFW for data centre and HQ", P.fortigate.image, "firewall فایروال"),
    C("fortiweb", "fortinet", "FortiWeb", "فایروال برنامه‌های وب", "Web application firewall", P.fortiweb.image, "waf وب"),
    C("fortimail", "fortinet", "FortiMail", "امنیت ایمیل سازمانی", "Secure email gateway", P.fortimail.image, "email ایمیل"),
    C("fortimanager", "fortinet", "FortiManager", "مدیریت متمرکز تجهیزات امنیتی", "Central security management", P.fortimanager.image, "management مدیریت"),
    C("fortianalyzer", "fortinet", "FortiAnalyzer", "تحلیل و ثبت رویدادهای امنیتی", "Security analytics & logging", P.fortianalyzer.image, "log گزارش"),
    C("xgs-2100", "sophos", "Sophos XGS 2100", "فایروال با حفاظت هماهنگ", "Firewall with synchronized security", P.sophos.image, "firewall فایروال"),
    C("xgs-4300", "sophos", "Sophos XGS 4300", "فایروال برای شبکه‌های بزرگ", "Firewall for large networks", P.sophos.image, "firewall فایروال"),
    C("kes", "kaspersky", "Kaspersky Endpoint Security", "امنیت نقاط پایانی سازمان", "Endpoint security for business", P.kaspersky.image, "antivirus آنتی‌ویروس"),
    C("ds923", "synology", "Synology DS923+", "ذخیره‌ساز تحت شبکه رومیزی", "Desktop NAS", P.synology.image, "nas ذخیره‌ساز"),
    C("rs1221", "synology", "Synology RS1221+", "ذخیره‌ساز تحت شبکه رک‌مونت", "Rackmount NAS", P.synology.image, "nas ذخیره‌ساز"),
    C("ts-873a", "qnap", "QNAP TS-873A", "ذخیره‌ساز تحت شبکه سازمانی", "Business NAS", P.qnap.image, "nas ذخیره‌ساز"),
    C("offlineguard", "offlineguard", "OfflineGuard", "نرم‌افزار پشتیبان‌گیری آفلاین", "Offline backup software", undefined, "backup پشتیبان نرم‌افزار software"),
  ],
};

/* ---------------- §5 Services ---------------- */
export const services = {
  title: t("خدمات تخصصی مانتکو", "Manetco professional services"),
  text: t("از ارزیابی نیاز تا پشتیبانی، هر مرحله پروژه را با یک تیم پیش ببرید.", "From needs assessment to support, run every stage with one team."),
  consult: t("درخواست مشاوره تخصصی", "Request expert advice"),
  all: t("مشاهده خدمات تخصصی", "View all services"),
};

/* ---------------- §6 Projects ---------------- */
export type Project = { id: string; industry: string; title: T; text: T; tags: T[]; icon: string };

export const projects = {
  title: t("پروژه‌ها و مطالعات کاربردی مانتکو", "Manetco projects & case studies"),
  filter: t("فیلتر", "Filter"),
  industry: t("صنعت", "Industry"),
  all: t("همه صنایع", "All industries"),
  cta: t("بررسی راهکار متناسب با سازمان شما", "Find the right solution for your organisation"),
  more: t("مطالعه پروژه", "Read case study"),
  note: t("پروژه‌ها نمونه هستند و با پروژه‌های واقعی جایگزین می‌شوند.", "Projects are samples and will be replaced with real case studies."),
  industries: [
    { id: "banking", label: t("بانکداری و خدمات مالی", "Banking & finance"), icon: "fa-building-columns" },
    { id: "oil", label: t("نفت، گاز و پتروشیمی", "Oil, gas & petrochemicals"), icon: "fa-industry" },
    { id: "health", label: t("سلامت و درمان", "Healthcare"), icon: "fa-hospital" },
    { id: "edu", label: t("آموزش و دانشگاه", "Education"), icon: "fa-graduation-cap" },
  ],
  items: [
    { id: "p1", industry: "banking", icon: "fa-shield-halved", title: t("یکپارچه‌سازی امنیت شعب یک بانک", "Unified security for a bank's branches"), text: t("استقرار فایروال نسل جدید در شعب و مدیریت متمرکز از ستاد.", "Next-generation firewalls in every branch, managed centrally from HQ."), tags: [t("امنیت شبکه", "Network security"), t("فورتی گیت", "FortiGate")] },
    { id: "p2", industry: "banking", icon: "fa-envelope-circle-check", title: t("امنیت ایمیل یک مؤسسه مالی", "Email security for a financial institution"), text: t("کاهش ایمیل‌های فیشینگ با درگاه امن ایمیل.", "Fewer phishing emails with a secure email gateway."), tags: [t("امنیت ایمیل", "Email security")] },
    { id: "p3", industry: "oil", icon: "fa-database", title: t("ذخیره‌سازی متمرکز یک مجتمع پتروشیمی", "Central storage for a petrochemical plant"), text: t("تجمیع داده‌های واحدها در ذخیره‌ساز تحت شبکه با پشتیبان‌گیری خودکار.", "Plant data consolidated on NAS with automatic backup."), tags: [t("ذخیره‌سازی", "Storage"), t("سینولوژی", "Synology")] },
    { id: "p4", industry: "oil", icon: "fa-network-wired", title: t("بازطراحی شبکه یک شرکت نفتی", "Network redesign for an oil company"), text: t("طراحی و پیاده‌سازی شبکه پایدار برای سایت‌های عملیاتی.", "A stable network designed and built for field sites."), tags: [t("زیرساخت شبکه", "Infrastructure")] },
    { id: "p5", industry: "health", icon: "fa-rotate", title: t("پشتیبان‌گیری و بازیابی یک بیمارستان", "Backup and recovery for a hospital"), text: t("طرح بازیابی پس از بحران برای سامانه‌های درمانی.", "A disaster-recovery plan for clinical systems."), tags: [t("تداوم کسب‌وکار", "Business continuity"), t("کیونپ", "QNAP")] },
    { id: "p6", industry: "edu", icon: "fa-laptop-code", title: t("امنیت نقاط پایانی یک دانشگاه", "Endpoint security for a university"), text: t("حفاظت متمرکز از سیستم‌های کارکنان و آزمایشگاه‌ها.", "Central protection for staff and lab computers."), tags: [t("نقاط پایانی", "Endpoints"), t("کسپرسکی", "Kaspersky")] },
  ] satisfies Project[],
};

/* ---------------- §7 Why Manetco ---------------- */
export const why = {
  title: t("چرا مانتکو ؟", "Why Manetco?"),
  text: t("دلایلی که سازمان‌ها برای تأمین و پشتیبانی زیرساخت به ما اعتماد می‌کنند.", "Why organisations trust us to supply and support their infrastructure."),
  cta: t("آشنایی بیشتر با مانتکو", "More about Manetco"),
  statsLabel: t("آمار (اعداد نمونه است)", "Figures (sample numbers)"),
  reasons: [
    { icon: "fa-award", title: t("نمایندگی برندهای معتبر", "Authorised partner of leading vendors"), text: t("همکاری مستقیم با برندهای امنیت شبکه و ذخیره‌سازی.", "Direct partnerships with security and storage vendors.") },
    { icon: "fa-people-group", title: t("مهندسان دارای گواهینامه", "Certified engineers"), text: t("تیم فنی با تجربه اجرای پروژه در صنایع مختلف.", "A technical team with project experience across industries.") },
    { icon: "fa-route", title: t("یک مسیر از مشاوره تا پشتیبانی", "One path from advice to support"), text: t("مشاوره، تأمین، پیاده‌سازی و پشتیبانی با یک تیم.", "Advice, supply, implementation and support from one team.") },
    { icon: "fa-box-open", title: t("موجودی و تحویل سریع", "Stock and fast delivery"), text: t("تأمین و ارسال تجهیزات به سراسر کشور.", "Supply and delivery across the country.") },
  ],
  /* Sample figures: not company facts */
  stats: [
    { value: 20, suffix: "+", label: t("سال تجربه", "years of experience") },
    { value: 500, suffix: "+", label: t("پروژه اجراشده", "projects delivered") },
    { value: 300, suffix: "+", label: t("مشتری سازمانی", "business customers") },
    { value: 6, suffix: "", label: t("برند تخصصی", "specialist brands") },
  ],
  brands: ["Fortinet", "Sophos", "Kaspersky", "Synology", "QNAP", "OfflineGuard"],
};

/* ---------------- §8 Contact strip + newsletter ---------------- */
export const contact = {
  title: t("ارتباط با مانتکو", "Contact Manetco"),
  phone: t("شماره تماس شرکت", "Company phone"),
  email: t("ایمیل سازمانی", "Company email"),
  emailValue: "info@manetco.ir",
  address: t("نشانی دفاتر مرکزی", "Head office address"),
  addressValue: t(
    "تهران، بلوار نلسون ماندلا، خیابان عاطفی غربی، پلاک ۱۱۲، واحد ۲",
    "Unit 2, No. 112, West Atefi St., Nelson Mandela Blvd., Tehran",
  ),
  newsletter: t("با تازه‌ترین‌های مانتکو همراه باشید.", "Stay up to date with Manetco."),
  newsletterHint: t("خبرها، مقاله‌ها و رویدادهای آموزشی، حداکثر یک ایمیل در ماه.", "News, articles and training events, at most one email a month."),
  emailField: t("ایمیل", "Email"),
  subscribe: t("عضویت", "Subscribe"),
  subscribed: t("عضویت شما ثبت شد. (نمایشی: چیزی ارسال نمی‌شود)", "You're subscribed. (Demo: nothing is sent)"),
  invalidEmail: t("یک نشانی ایمیل معتبر وارد کنید.", "Enter a valid email address."),
};

/* ---------------- §9 Consultation form (fields + options from manetco-core forms.php) ---------------- */
export const consultForm = {
  title: t("مشاوره تخصصی", "Expert consultation"),
  intro: t("فرم را پر کنید تا کارشناسان ما برای بررسی نیاز شما تماس بگیرند.", "Fill in the form and our specialists will call you to discuss your needs."),
  productType: t("نوع محصول موردنیاز", "Product type needed"),
  productTypes: [t("امنیت شبکه و فایروال", "Network security & firewall"), t("ذخیره‌سازی و مدیریت داده", "Storage & data management"), t("سایر", "Other")],
  challenge: t("چالش سازمانی", "Organisational challenge"),
  challenges: [t("امنیت و نفوذ", "Security & intrusion"), t("پشتیبان‌گیری و بازیابی داده", "Data backup & recovery"), t("سایر", "Other")],
  multiHint: t("یک یا چند گزینه", "Choose one or more"),
  name: t("نام و نام خانوادگی", "Full name"),
  phone: t("شماره تماس", "Phone number"),
  company: t("نام سازمان", "Organisation"),
  description: t("شرح مختصری از مسئله:", "Briefly describe the problem:"),
  optional: t("اختیاری", "optional"),
  submit: t("ارسال درخواست", "Send request"),
  close: t("بستن", "Close"),
  pickOne: t("دست‌کم یک گزینه را انتخاب کنید.", "Choose at least one option."),
  required: t("این بخش را پر کنید.", "Please fill this in."),
  badPhone: t("شماره تماس معتبر وارد کنید.", "Enter a valid phone number."),
  doneTitle: t("درخواست شما ثبت شد", "Request received"),
  doneText: t("کارشناسان ما به‌زودی با شما تماس می‌گیرند. (نمایشی: چیزی ارسال نمی‌شود)", "Our specialists will call you soon. (Demo: nothing is sent)"),
};
