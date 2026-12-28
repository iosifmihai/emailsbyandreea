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
 * English pages missing from the list (the articles) have no Romanian version
 * planned. Plain Node scripts import this file, so it must not import others.
 */
export const routeMap = [
  { en: "/", ro: "/ro", published: true },
  { en: "/services", ro: "/ro/servicii", published: false },
  { en: "/services/audit", ro: "/ro/servicii/audit-email-marketing", published: false },
  { en: "/services/strategy", ro: "/ro/servicii/strategie-email-marketing", published: false },
  {
    en: "/services/account-setup",
    ro: "/ro/servicii/configurare-cont-email-marketing",
    published: false,
  },
  {
    en: "/services/automation-setup",
    ro: "/ro/servicii/automatizari-email-marketing",
    published: false,
  },
  {
    en: "/services/flow-optimization",
    ro: "/ro/servicii/optimizare-automatizari-email",
    published: false,
  },
  { en: "/services/newsletters", ro: "/ro/servicii/newslettere", published: false },
  {
    en: "/services/pop-up-implementation",
    ro: "/ro/servicii/implementare-pop-up",
    published: false,
  },
  { en: "/services/sms-marketing", ro: "/ro/servicii/sms-marketing", published: false },
  { en: "/services/reporting", ro: "/ro/servicii/raportare-email-marketing", published: false },
  { en: "/about", ro: "/ro/despre", published: false },
  { en: "/blog", ro: "/ro/jurnal", published: false },
  { en: "/reviews", ro: "/ro/recenzii", published: false },
  { en: "/contact", ro: "/ro/contact", published: false },
  { en: "/privacy-policy", ro: "/ro/politica-de-confidentialitate", published: false },
  { en: "/cookie-policy", ro: "/ro/politica-de-cookie-uri", published: false },
  { en: "/disclaimer", ro: "/ro/limitarea-raspunderii", published: false },
  { en: "/terms-and-conditions", ro: "/ro/termeni-si-conditii", published: false },

  // Written in Romanian only, at an address that predates /ro.
  { en: null, ro: "/mini-audit-black-friday", published: true },
];

/** The pages that exist in both languages. */
export const publishedPairs = routeMap.filter((r) => r.published && r.en && r.ro);

const normalize = (path) => path.replace(/\/+$/, "").toLowerCase() || "/";

/**
 * The language a page is written in. Only a published Romanian address counts:
 * anything else under /ro is a 404, and the 404 page is English.
 */
export function languageOf(path) {
  const here = normalize(path);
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
