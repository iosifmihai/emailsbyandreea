/**
 * Which English address pairs with which Romanian one.
 *
 * The router, the prerenderer, the sitemap, the hreflang tags, the language
 * switcher and the navigation all read this list, so they cannot disagree.
 *
 * `published: false` reserves the Romanian address without creating it: it is
 * not routed, built or listed, and Romanian navigation leads to the English
 * page. Set it to true only once the page reads its words through useI18n and
 * has its Romanian copy in ro.js.
 *
 * English pages missing from the list (most articles) have no Romanian version
 * planned. The words of a Romanian article are in roArticles.js. Plain Node scripts import this file, so it must not import others.
 */
export const routeMap = [
  { en: "/", ro: "/ro", published: true },
  { en: "/services", ro: "/ro/servicii", published: true },
  { en: "/services/audit", ro: "/ro/servicii/audit-email-marketing", published: true },
  { en: "/services/strategy", ro: "/ro/servicii/strategie-email-marketing", published: true },
  {
    en: "/services/account-setup",
    ro: "/ro/servicii/configurare-cont-email-marketing",
    published: true,
  },
  {
    en: "/services/automation-setup",
    ro: "/ro/servicii/automatizari-email-marketing",
    published: true,
  },
  {
    en: "/services/flow-optimization",
    ro: "/ro/servicii/optimizare-automatizari-email",
    published: true,
  },
  { en: "/services/newsletters", ro: "/ro/servicii/newslettere", published: true },
  {
    en: "/services/pop-up-implementation",
    ro: "/ro/servicii/implementare-pop-up",
    published: true,
  },
  { en: "/services/sms-marketing", ro: "/ro/servicii/sms-marketing", published: true },
  { en: "/services/reporting", ro: "/ro/servicii/raportare-email-marketing", published: true },
  { en: "/about", ro: "/ro/despre", published: true },
  { en: "/blog", ro: "/ro/jurnal", published: true },
  {
    en: "/blog/complete-guide-to-email-marketing-how-to-grow-sales-through-automation",
    ro: "/ro/jurnal/ghid-email-marketing-klaviyo",
    published: true,
  },
  { en: "/reviews", ro: "/ro/recenzii", published: true },
  { en: "/contact", ro: "/ro/contact", published: true },
  { en: "/privacy-policy", ro: "/ro/politica-de-confidentialitate", published: true },
  { en: "/cookie-policy", ro: "/ro/politica-de-cookie-uri", published: true },
  { en: "/disclaimer", ro: "/ro/limitarea-raspunderii", published: true },
  { en: "/terms-and-conditions", ro: "/ro/termeni-si-conditii", published: true },

  // Written in Romanian only; the first address predates /ro.
  { en: null, ro: "/mini-audit-black-friday", published: true },
  { en: null, ro: "/ro/specialist-themarketer", published: true },
];

/** The pages that exist in both languages. */
export const publishedPairs = routeMap.filter((r) => r.published && r.en && r.ro);

const normalize = (path) => path.replace(/\/+$/, "").toLowerCase() || "/";

/**
 * The language a page is written in. Everything under /ro is Romanian,
 * including the 404 page a wrong address there leads to.
 */
export function languageOf(path) {
  const here = normalize(path);
  if (here === "/ro" || here.startsWith("/ro/")) return "ro";
  return routeMap.some((r) => r.published && r.ro === here) ? "ro" : "en";
}

/** Where a link to an English address leads for a reader of `lang`. */
export function localizedPath(path, lang) {
  if (lang === "en") return path;
  return publishedPairs.find((r) => r.en === path)?.[lang] ?? path;
}

/** The same page in `lang`, or that language's homepage when there is none. */
export function switchPath(path, lang) {
  const here = normalize(path);
  const pair = publishedPairs.find((r) => r.en === here || r.ro === here);
  return pair ? pair[lang] : localizedPath("/", lang);
}

/** The hreflang set of a page; empty unless both versions exist. */
export function alternatesFor(path) {
  const here = normalize(path);
  const pair = publishedPairs.find((r) => r.en === here || r.ro === here);
  if (!pair) return [];
  return [
    { hreflang: "en", path: pair.en },
    { hreflang: "ro", path: pair.ro },
    { hreflang: "x-default", path: pair.en },
  ];
}
