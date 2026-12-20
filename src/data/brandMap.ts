/**
 * Hero slide "from brand origin to all of Iran" (client: Manetco is the main supplier of the
 * brands in its portfolio; brands are imported from their home countries and distributed across
 * Iran from Tehran and Fars).
 *
 * ✏️ The client can correct everything here: brands, origin countries, product types, hubs.
 * Origins are each brand's headquarters country (public company information).
 * `local: true` = made in Iran (Manetco's own product): a pin in Iran, no import arc.
 */
import type { T } from "../i18n";

const t = (fa: string, en: string): T => ({ fa, en });

export type Origin = {
  id: string;
  country: T;
  /** pin position [lon, lat] (headquarters city or region) */
  at: [number, number];
  /** where the brand chip sits relative to the pin, so chips don't collide */
  chip: "start" | "end" | "above" | "below";
  /** made in Iran: pin without an import arc */
  local?: boolean;
};

export type Brand = { id: string; name: string; origin: string; products: T };

export const origins: Origin[] = [
  { id: "USA", country: t("آمریکا", "United States"), at: [-98, 39], chip: "end" },
  { id: "GBR", country: t("انگلستان", "United Kingdom"), at: [-1.3, 51.7], chip: "above" },
  { id: "RUS", country: t("روسیه", "Russia"), at: [37.6, 55.75], chip: "above" },
  { id: "IND", country: t("هند", "India"), at: [72.6, 23.0], chip: "below" },
  { id: "TWN", country: t("تایوان", "Taiwan"), at: [121.5, 25.0], chip: "below" },
  { id: "IRN", country: t("ایران، محصول مانتکو", "Iran, made by Manetco"), at: [52.53, 29.61], chip: "start", local: true },
];

export const brands: Brand[] = [
  { id: "fortinet", name: "Fortinet", origin: "USA", products: t("فایروال، امنیت ایمیل و وب، مدیریت امنیت", "Firewalls, email & web security, security management") },
  { id: "dellemc", name: "Dell EMC", origin: "USA", products: t("ذخیره‌سازی و پشتیبان‌گیری (Unity، Data Domain)", "Storage & backup (Unity, Data Domain)") },
  { id: "sophos", name: "Sophos", origin: "GBR", products: t("فایروال و امنیت نقاط پایانی", "Firewalls & endpoint security") },
  { id: "kaspersky", name: "Kaspersky", origin: "RUS", products: t("امنیت نقاط پایانی", "Endpoint security") },
  { id: "cyberoam", name: "Cyberoam", origin: "IND", products: t("فایروال یکپارچه (اکنون بخشی از Sophos)", "UTM firewalls (now part of Sophos)") },
  { id: "synology", name: "Synology", origin: "TWN", products: t("ذخیره‌ساز تحت شبکه و پشتیبان‌گیری", "NAS & backup") },
  { id: "qnap", name: "QNAP", origin: "TWN", products: t("ذخیره‌ساز تحت شبکه", "NAS") },
  { id: "offlineguard", name: "OfflineGuard", origin: "IRN", products: t("نرم‌افزار پشتیبان‌گیری آفلاین", "Offline backup software") },
];

/** Arrival point in Iran for the import arcs */
export const iranEntry: [number, number] = [51.39, 35.69];

export type Hub = { id: string; city: T; province: T; role: T; at: [number, number]; provinceId: string };
export const hubs: Hub[] = [
  { id: "thr", city: t("تهران", "Tehran"), province: t("استان تهران", "Tehran province"), role: t("دفتر مرکزی", "Head office"), at: [51.39, 35.69], provinceId: "IR-07" },
  {
    id: "shz",
    city: t("شیراز", "Shiraz"),
    province: t("استان فارس", "Fars province"),
    role: t("ماهان شبکه جنوب: مرکز فعالیت در جنوب کشور", "Mahan Shabakeh Jonoub: base for the south"),
    at: [52.53, 29.59],
    provinceId: "IR-14",
  },
];

/** Provincial capitals: the ends of the distribution lines (each served by the nearer hub) */
export const capitals: { id: string; name: T; at: [number, number] }[] = [
  { id: "IR-09", name: t("کرج", "Karaj"), at: [50.99, 35.84] },
  { id: "IR-26", name: t("قم", "Qom"), at: [50.88, 34.64] },
  { id: "IR-22", name: t("اراک", "Arak"), at: [49.69, 34.09] },
  { id: "IR-28", name: t("قزوین", "Qazvin"), at: [50.0, 36.27] },
  { id: "IR-11", name: t("زنجان", "Zanjan"), at: [48.48, 36.67] },
  { id: "IR-19", name: t("رشت", "Rasht"), at: [49.58, 37.28] },
  { id: "IR-21", name: t("ساری", "Sari"), at: [53.06, 36.56] },
  { id: "IR-27", name: t("گرگان", "Gorgan"), at: [54.43, 36.84] },
  { id: "IR-12", name: t("سمنان", "Semnan"), at: [53.39, 35.58] },
  { id: "IR-31", name: t("بجنورد", "Bojnurd"), at: [57.33, 37.47] },
  { id: "IR-30", name: t("مشهد", "Mashhad"), at: [59.61, 36.3] },
  { id: "IR-29", name: t("بیرجند", "Birjand"), at: [59.22, 32.87] },
  { id: "IR-03", name: t("اردبیل", "Ardabil"), at: [48.29, 38.25] },
  { id: "IR-01", name: t("تبریز", "Tabriz"), at: [46.29, 38.08] },
  { id: "IR-02", name: t("ارومیه", "Urmia"), at: [45.08, 37.55] },
  { id: "IR-16", name: t("سنندج", "Sanandaj"), at: [47.0, 35.31] },
  { id: "IR-17", name: t("کرمانشاه", "Kermanshah"), at: [47.07, 34.31] },
  { id: "IR-24", name: t("همدان", "Hamadan"), at: [48.51, 34.8] },
  { id: "IR-20", name: t("خرم‌آباد", "Khorramabad"), at: [48.36, 33.49] },
  { id: "IR-05", name: t("ایلام", "Ilam"), at: [46.42, 33.64] },
  { id: "IR-10", name: t("اهواز", "Ahvaz"), at: [48.67, 31.32] },
  { id: "IR-08", name: t("شهرکرد", "Shahrekord"), at: [50.86, 32.33] },
  { id: "IR-04", name: t("اصفهان", "Isfahan"), at: [51.67, 32.65] },
  { id: "IR-18", name: t("یاسوج", "Yasuj"), at: [51.59, 30.67] },
  { id: "IR-06", name: t("بوشهر", "Bushehr"), at: [50.84, 28.97] },
  { id: "IR-25", name: t("یزد", "Yazd"), at: [54.37, 31.9] },
  { id: "IR-15", name: t("کرمان", "Kerman"), at: [57.08, 30.28] },
  { id: "IR-23", name: t("بندرعباس", "Bandar Abbas"), at: [56.27, 27.18] },
  { id: "IR-13", name: t("زاهدان", "Zahedan"), at: [60.86, 29.5] },
];

/** Water labels on the Iran scene */
export const seas: { name: T; at: [number, number] }[] = [
  { name: t("خلیج فارس", "Persian Gulf"), at: [51.6, 26.9] },
  { name: t("دریای خزر", "Caspian Sea"), at: [51.4, 38.4] },
];

export const mapCopy = {
  scene1: t("واردات از کشور مبدا", "Imported from the brand's home country"),
  scene2: t("توزیع در سراسر ایران", "Distributed across Iran"),
  scene1Short: t("واردات", "Import"),
  scene2Short: t("توزیع", "Distribution"),
  provinces: t("استان", "provinces"),
  replay: t("پخش دوباره", "Replay"),
  products: t("محصولات", "Products"),
  hubLabel: t("مراکز توزیع", "Distribution hubs"),
  /* text alternative */
  srTitle: t("مسیر تامین برندها", "How the brands reach customers"),
  srImport: t("وارد ایران می‌شود", "is imported to Iran"),
  srLocal: t("ساخت مانتکو در ایران", "built by Manetco in Iran"),
  srDistribute: t(
    "از تهران (دفتر مرکزی) و شیراز در استان فارس در سراسر ایران توزیع می‌شود.",
    "and distributed across Iran from Tehran (head office) and Shiraz in Fars.",
  ),
  /* Province borders are OpenStreetMap data (ODbL): this credit must stay visible.
     World map: Natural Earth (public domain, no credit needed). */
  credit: t("© OpenStreetMap", "© OpenStreetMap"),
  loading: t("در حال بارگذاری نقشه", "Loading map"),
};
