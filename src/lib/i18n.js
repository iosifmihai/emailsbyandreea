/**
 * Language selection. The address alone decides: nothing is stored, and the
 * browser's own language is never consulted, so the build and the first render
 * in the browser always agree.
 *
 * Both sets hold the very objects copyRegistry.js writes saved text into, not
 * copies of them, which is what keeps the on-site editor working in either
 * language. Romanian text is registered under its own "ro." keys.
 */
import { useLocation } from "react-router-dom";
import * as content from "../data/content";
import { metrics } from "../data/credentials";
import { klaviyoAuditPage } from "../data/klaviyoAudit";
import { legalPages } from "../data/legal";
import { ro } from "../data/ro";
import { languageOf, localizedPath } from "../data/routeMap";
import { pillars, services } from "../data/services";
import { legalNav, primaryNav, site } from "../data/site";
import { ui } from "../data/ui";

const COPY = {
  en: {
    ui,
    site,
    primaryNav,
    legalNav,
    services,
    pillars,
    servicesPage: content.servicesPage,
    commercialTerms: content.commercialTerms,
    klaviyoAuditPage,
    aboutPage: content.aboutPage,
    reviewsPage: content.reviewsPage,
    contactPage: content.contactPage,
    legal: legalPages,
    metrics,
    hero: content.hero,
    meetMe: content.meetMe,
    servicesIntro: content.servicesIntro,
    newsletter: content.newsletter,
    outcomes: content.outcomes,
    strategic: content.strategic,
    finalCta: content.finalCta,
  },
  ro,
};

/**
 * The current page's language, its words, and `path`, which turns an English
 * address into the one a reader of this language should be sent to.
 */
export function useI18n() {
  const { pathname } = useLocation();
  const lang = languageOf(pathname);
  return { lang, copy: COPY[lang], path: (to) => localizedPath(to, lang) };
}

/** Puts values into a sentence: fill("Rated {value}", { value: 5 }). */
export const fill = (text, values) =>
  text.replace(/\{(\w+)\}/g, (match, key) => values[key] ?? match);

const DATE_LOCALE = { en: "en-GB", ro: "ro-RO" };

export const formatDate = (iso, lang) =>
  iso
    ? new Date(iso).toLocaleDateString(DATE_LOCALE[lang], {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC", // the same day at build time and in every browser
      })
    : null;
