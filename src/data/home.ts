/**
 * Home page content: the client's "Home Page" sheet (Manetco Menu Architecture 1405.09.15) and
 * our structured version («ساختار صفحه اصلی», Site Architecture 1405.09.29).
 * Sheet copy is used verbatim where it exists.
 */
import type { T } from "../i18n";
import type { products as P } from "./menu";
import companyData from "./company.json";
import productData from "./home-products.json";
import guideData from "./size-guide.json";

const t = (fa: string, en: string): T => ({ fa, en });

export const CONSULT = "/consulting/";

/* Product, size-guide and company data come from the client's 1405 catalogue and the site's
   products API (snapshot 1405/10/02). Don't add specs, figures, customers or awards that are not
   in them. */

/* ---------------- §2 Value Proposition (mission + capabilities, catalogue) ---------------- */
export const values = {
  title: t("همراه سازمان شما در چرخه عمر زیرساخت فناوری و امنیت", "With your organisation through the life of its infrastructure and security"),
  text: t(
    "از شناخت نیازمندی و طراحی معماری تا پیاده‌سازی، یکپارچه‌سازی، بهره‌برداری و پشتیبانی.",
    "From understanding the need and designing the architecture to implementation, integration, operation and support.",
  ),
  items: [
    { icon: "fa-shield-halved", href: "/solutions/network-security/", title: t("امنیت شبکه و اطلاعات", "Network and information security"), text: t("حفاظت و کنترل ترافیک شبکه، امنیت نقاط پایانی، ایمیل و برنامه‌های وب، تحلیل رخدادها و پاسخ هماهنگ به تهدیدات؛ با راهکارهای Fortinet، Sophos و Kaspersky.", "Traffic protection and control, endpoint, email and web application security, event analysis and coordinated response, with Fortinet, Sophos and Kaspersky.") },
    { icon: "fa-database", href: "/solutions/data-storage/", title: t("ذخیره‌سازی و مدیریت داده", "Storage and data management"), text: t("ذخیره‌سازی متمرکز، پشتیبان‌گیری و بازیابی، مجازی‌سازی و تداوم کسب‌وکار؛ با راهکارهای Synology و QNAP.", "Central storage, backup and recovery, virtualization and business continuity, with Synology and QNAP.") },
    { icon: "fa-truck-fast", href: "/services/procurement/", title: t("بازرگانی و زنجیره تامین تجهیزات", "Procurement and supply chain"), text: t("تامین تجهیزات از کانال‌های معتبر و قابل استعلام و برنامه‌ریزی تامین متناسب با زمان‌بندی پروژه.", "Equipment from trusted, verifiable channels, with supply planned around the project schedule.") },
    { icon: "fa-headset", href: "/services/support/", title: t("پشتیبانی و خدمات پس از فروش", "Support and after-sales service"), text: t("پشتیبانی چندسطحی L1 / L2 / L3، پشتیبانی از راه دور و اعزام نیروی فنی، پاسخگویی ۵×۸ و سرویس ۲۴×۷ بر اساس SLA قرارداد.", "L1 / L2 / L3 support, remote help and on-site engineers, 5×8 response and 24×7 service under the contract SLA.") },
  ],
};

/* ---------------- §3 Problem-Based Solutions ---------------- */
export type Challenge = { text: T; solution: { title: T; href: string; text: T }; products: (keyof typeof P)[] };
export type ProblemDomain = { id: string; icon: string; label: T; question: T; challenges: Challenge[] };

const S = (fa: string, en: string, href: string, tfa: string, ten: string) => ({ title: t(fa, en), href, text: t(tfa, ten) });

export const problems = {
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
          solution: S("طراحی و توسعه زیرساخت شبکه", "Network Infrastructure Design & Deployment", "/solutions/network-infrastructure/design-deployment/", "طراحی، تامین و راه‌اندازی شبکه متناسب با نیاز امروز و آینده.", "Design, supply and roll out a network sized for today and tomorrow."),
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
export const catalog = {
  title: t("محصولات و تکنولوژی‌های مانتکو", "Manetco products & technologies"),
  text: t("منتخبی از تجهیزات امنیت شبکه، ذخیره‌سازی و نرم‌افزارهای امنیتی؛ از هر دسته چند محصول.", "A selection of network security, storage and security software, with a few products from every category."),
  seeAll: t("مشاهده همه محصولات", "View all products"),
  sampleImage: t("تصویر نمونه", "Sample image"),
  notFound: t("محصول مورد نظر شما در این فهرست نیست؟", "Can't find the product you need?"),
  inquiry: t("استعلام محصول", "Product inquiry"),
};

type CategoryId = keyof typeof productData.categories;
export type HomeProduct = { id: number; cat: string; category: T; model: string; href: string; text: T; image?: string; sample?: boolean };

/* What the category is, for products whose own summary is still empty on the site */
const categoryText: Partial<Record<CategoryId, T>> = {
  fortianalyzer: t("ثبت و تحلیل متمرکز رویدادهای امنیتی.", "Central logging and analysis of security events."),
  fortiweb: t("فایروال برنامه‌های وب.", "Web application firewall."),
  cyberoam: t("فایروال یکپارچه سازمانی.", "Unified firewall for organisations."),
  dell: t("ذخیره‌ساز سازمانی.", "Enterprise storage."),
};

type RawProduct = { id: number; cat: string; model: string; href: string; fa?: string; en?: string; image?: string; sample?: boolean };
const homeProducts: HomeProduct[] = (productData.items as RawProduct[]).map((p) => {
  const cat = p.cat as CategoryId;
  return { ...p, category: productData.categories[cat], // the summary opens with the category and model, which the card already shows
  text: p.fa ? t(p.fa.replace(/^[^؛]*؛ /, ""), p.en ?? "") : (categoryText[cat] ?? t("", "")) };
});

const shuffle = <V,>(list: V[]): V[] => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

/** Random products, categories taking turns in a fixed random order, so neighbours always differ. */
export function mixedProducts(): HomeProduct[] {
  const groups = shuffle(Object.keys(productData.categories)).map((c) => shuffle(homeProducts.filter((p) => p.cat === c)));
  // start with a product that has a photo
  while (!groups[0][0]?.image) groups.push(groups.shift()!);
  const out: HomeProduct[] = [];
  for (let round = 0; out.length < homeProducts.length; round++) for (const g of groups) if (g[round]) out.push(g[round]);
  return out;
}

/* ---------------- Which model for which organisation size (catalogue) ---------------- */
export const guide = {
  title: t("کدام مدل برای اندازه سازمان شما؟", "Which model fits the size of your organisation?"),
  text: t("اندازه سازمان را انتخاب کنید تا مدل‌های متناسب هر برند را ببینید.", "Choose the size of your organisation to see the models each brand offers for it."),
  sizeLabel: t("اندازه سازمان", "Organisation size"),
  /* `tiers`: the catalogue's own size names that answer each choice */
  sizes: [
    { id: "small", tiers: ["small"], label: t("سازمان کوچک", "Small organisation"), hint: t("دفاتر کوچک و شعب", "Small offices and branches") },
    { id: "mid", tiers: ["smb", "mid"], label: t("سازمان متوسط", "Mid-size organisation"), hint: t("دفتر مرکزی و واحدهای تخصصی", "Head offices and departments") },
    { id: "enterprise", tiers: ["enterprise", "industrial"], label: t("سازمان بزرگ", "Large organisation"), hint: t("مراکز داده و زیرساخت‌های بزرگ", "Data centres and large infrastructure") },
  ],
  /* `product`: the matching option (index) of the consultation form */
  needs: [
    { product: 0, label: t("امنیت شبکه و فایروال", "Network security and firewall"), brands: ["fortinet", "sophos"] },
    { product: 1, label: t("ذخیره‌سازی و مدیریت داده", "Storage and data management"), brands: ["synology", "qnap"] },
    { product: 2, label: t("حفاظت از کاربران و سرورها", "Endpoint and server protection"), brands: ["kaspersky"] },
  ],
  cta: t("مشاوره برای انتخاب مدل", "Get help choosing a model"),
};
export const sizeGuide = guideData;
export const company = companyData;

/* ---------------- §5 Services ---------------- */
export const services = {
  title: t("خدمات تخصصی مانتکو", "Manetco professional services"),
  text: t("از ارزیابی نیاز تا پشتیبانی، هر مرحله پروژه را با یک تیم پیش ببرید.", "From needs assessment to support, run every stage with one team."),
  consult: t("درخواست مشاوره تخصصی", "Request expert advice"),
  all: t("مشاهده خدمات تخصصی", "View all services"),
};

/* ---------------- §6 Projects ---------------- */
export const projects = {
  title: t("پروژه شما در کدام صنعت است؟", "Which industry is your project in?"),
  text: t("صنعت خود را انتخاب کنید تا راهکار متناسب با سازمان شما را با هم بررسی کنیم.", "Choose your industry and we'll look at the right solution for your organisation together."),
  industries: [
    { id: "banking", label: t("بانکداری و خدمات مالی", "Banking & finance"), icon: "fa-building-columns" },
    { id: "oil", label: t("نفت، گاز و پتروشیمی", "Oil, gas & petrochemicals"), icon: "fa-industry" },
    { id: "health", label: t("سلامت و درمان", "Healthcare"), icon: "fa-hospital" },
    { id: "edu", label: t("آموزش و دانشگاه", "Education"), icon: "fa-graduation-cap" },
  ],
  needsTitle: t("به چه چیزی نیاز دارید؟", "What do you need?"),
  // The solutions menu's four areas; product/challenge = the matching options (index) in consultForm
  needs: [
    { id: "security", label: t("امنیت شبکه و اطلاعات", "Network & information security"), product: 0, challenge: 0 },
    { id: "storage", label: t("ذخیره‌سازی و مدیریت داده", "Storage & data management"), product: 1 },
    { id: "continuity", label: t("حفاظت از داده و تداوم کسب‌وکار", "Data protection & business continuity"), challenge: 1 },
    { id: "network", label: t("زیرساخت شبکه و ارتباطات", "Network infrastructure"), product: 2 },
  ] as { id: string; label: T; product?: number; challenge?: number }[],
  // {industry} and {need} are replaced by the choices
  sentence: t("سازمان ما در حوزه {industry} فعال است و برای {need} مشاوره می‌خواهد.", "We work in {industry} and want advice on {need}."),
  cta: t("ادامه در فرم مشاوره", "Continue to the form"),
};

/* ---------------- §7 Why Manetco ---------------- */
export const why = {
  title: t("چرا مانتکو؟", "Why Manetco?"),
  text: t("گواهینامه‌ها و مجوزهایی که پشتوانه کار ما هستند.", "The certificates and licences behind our work."),
  cta: t("آشنایی بیشتر با مانتکو", "More about Manetco"),
};

/* ---------------- Company history (catalogue timeline: src/data/company.json) ---------------- */
export const history = {
  title: t("مانتکو از ۱۳۸۷ تا امروز", "Manetco from 2008 to today"),
  text: t("از شکل‌گیری کسب‌وکار تا تحول سازمانی، در دوازده ایستگاه.", "From the start of the business to a new organisation, in twelve stops."),
  // one per milestone, in the timeline's order
  icons: ["fa-flag", "fa-boxes-stacked", "fa-file-signature", "fa-building", "fa-handshake", "fa-shield-halved", "fa-globe", "fa-truck-fast", "fa-database", "fa-sitemap", "fa-location-dot", "fa-arrows-rotate"],
};

/* ---------------- §8 Contact + newsletter (in the footer) ---------------- */
export const contact = {
  title: t("ایستگاه بعدی، پروژه شماست", "Next stop: your project"),
  text: t("نیازتان را بگویید تا کارشناسان ما مسیر مناسب را با شما بررسی کنند.", "Tell us what you need and our specialists will work out the right route with you."),
  siteMap: t("نقشه سایت", "Site map"),
  email: t("ایمیل سازمانی", "Company email"),
  emailValue: "info@manetco.ir",
  offices: [
    {
      title: t("دفتر مرکزی", "Head office"),
      address: t("تهران، بلوار نلسون ماندلا، خیابان عاطفی غربی، پلاک ۱۱۲، واحد ۲", "Unit 2, No. 112, West Atefi St., Nelson Mandela Blvd., Tehran"),
    },
    { title: t("دفتر جنوب کشور", "Southern office"), address: t("شیراز", "Shiraz") },
  ],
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
