import { useEffect } from "react";
import { alternatesFor, languageOf } from "../data/routeMap";
import { site } from "../data/site";
import { gaPageView } from "./googleTag";

const SUFFIX = site.name;
const OG_LOCALE = { en: "en_GB", ro: "ro_RO" };

/** Creates or updates a <meta>, tagging it so it can be cleaned up later. */
function setMeta(selector, attrs) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("data-seo", "");
    document.head.appendChild(el);
  }
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"][data-seo]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    el.setAttribute("data-seo", "");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

/** The page's language versions. Replaced whole: most pages have none. */
function setAlternates(alternates) {
  document.head
    .querySelectorAll('link[rel="alternate"][data-seo]')
    .forEach((node) => node.remove());
  alternates.forEach(({ hreflang, href }) => {
    const el = document.createElement("link");
    el.setAttribute("rel", "alternate");
    el.setAttribute("data-seo", "");
    el.setAttribute("hreflang", hreflang);
    el.setAttribute("href", href);
    document.head.appendChild(el);
  });
}

const alternateLinks = (path, noindex) =>
  noindex
    ? []
    : alternatesFor(path).map((a) => ({
        hreflang: a.hreflang,
        href: `${site.origin}${a.path}`,
      }));

/* ------------------------------------------------- build-time capture -- */

/* At build time there is no document to write into, so each route's tags are
   collected here instead and written straight into its HTML file. */
const SSR = typeof document === "undefined";
let sink = null;

export function resetHead() {
  sink = [];
}

export function collectHead() {
  const out = sink ?? [];
  sink = null;
  return out;
}

/**
 * Head manager. Every route renders exactly one <Seo>, which owns the title,
 * description, canonical, language versions, social cards and structured data.
 *
 * The same description serves twice: at build time it is written into the
 * page's HTML, so link-preview scrapers and crawlers that do not run
 * JavaScript read it; in the browser it is applied to the live document, so
 * client-side navigation keeps the head correct.
 */
export function Seo({
  title,
  description,
  path = "/",
  image = "/assets/brand/share-card.png",
  type = "website",
  jsonLd,
  noindex = false,
  article,
}) {
  const fullTitle = title ? `${title} | ${SUFFIX}` : SUFFIX;
  const url = `${site.origin}${path === "/" ? "/" : path}`;
  const imageUrl = image.startsWith("http") ? image : `${site.origin}${image}`;
  /* An array is valid JSON-LD too, so a page can describe itself in more than
     one way — a service and its place in the site, say — from one tag. */
  const ld = jsonLd ? JSON.stringify(jsonLd) : null;
  const locale = OG_LOCALE[languageOf(path)];

  if (SSR && sink) {
    sink.push({
      fullTitle,
      description,
      url,
      imageUrl,
      type,
      noindex,
      ld,
      article,
      locale,
      alternates: alternateLinks(path, noindex),
    });
  }

  useEffect(() => {
    document.title = fullTitle;

    setMeta('meta[name="description"]', { name: "description", content: description ?? "" });
    setMeta('meta[name="robots"]', {
      name: "robots",
      content: noindex ? "noindex, nofollow" : "index, follow",
    });
    setLink("canonical", url);
    setAlternates(alternateLinks(path, noindex));

    setMeta('meta[property="og:title"]', { property: "og:title", content: fullTitle });
    setMeta('meta[property="og:description"]', {
      property: "og:description",
      content: description ?? "",
    });
    setMeta('meta[property="og:type"]', { property: "og:type", content: type });
    setMeta('meta[property="og:url"]', { property: "og:url", content: url });
    setMeta('meta[property="og:image"]', { property: "og:image", content: imageUrl });
    setMeta('meta[property="og:site_name"]', { property: "og:site_name", content: SUFFIX });
    setMeta('meta[property="og:locale"]', { property: "og:locale", content: locale });

    setMeta('meta[name="twitter:card"]', {
      name: "twitter:card",
      content: "summary_large_image",
    });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: fullTitle });
    setMeta('meta[name="twitter:description"]', {
      name: "twitter:description",
      content: description ?? "",
    });
    setMeta('meta[name="twitter:image"]', { name: "twitter:image", content: imageUrl });
  }, [fullTitle, description, path, url, imageUrl, type, noindex, locale]);

  // Runs after the title effect above, so GA records this page's title.
  useEffect(() => {
    gaPageView();
  }, [fullTitle, url]);

  useEffect(() => {
    if (!ld) return undefined;
    /* The page already carries this from the build. Clearing it first is what
       stops the same description being stated twice, once in the file and
       once by React. */
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-seo]')
      .forEach((node) => node.remove());

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo", "");
    script.textContent = ld;
    document.head.appendChild(script);
    return () => script.remove();
  }, [ld]);

  return null;
}

/* ------------------------------------------------- structured data ----- */
/* Only descriptive schema is emitted: the business, its services, real
   reviews and real FAQ content. Only facts the site states or the owner
   supplied are asserted. */

/* Stable identifiers, so every page describes the same business and person. */
const BUSINESS_ID = `${site.origin}/#business`;
const PERSON_ID = `${site.origin}/about#andreea`;

/** Points at the business from a page that does not describe it in full. */
export const businessRef = {
  "@type": "ProfessionalService",
  "@id": BUSINESS_ID,
  name: site.name,
  url: `${site.origin}/`,
};

/** Points at the founder from a page without the full description. */
export const personRef = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: site.person,
  url: `${site.origin}/about`,
};

const businessNode = {
  ...businessRef,
  email: site.email,
  image: `${site.origin}/assets/brand/logo.png`,
  description: "Email and SMS marketing services for e-commerce brands.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sibiu",
    addressCountry: "RO",
  },
  areaServed: ["United States", "United Kingdom", "European Union"],
  founder: { "@id": PERSON_ID },
  sameAs: [
    "https://www.instagram.com/emailsby.andreea/",
    "https://www.facebook.com/profile.php?id=61569190987440",
  ],
};

const personNode = {
  ...personRef,
  image: `${site.origin}/assets/brand/portrait-about.png`,
  worksFor: { "@id": BUSINESS_ID },
  hasCredential: [
    "Klaviyo Omnichannel Strategy Certificate",
    "Klaviyo Product Certificate",
    "Klaviyo Deliverability Certificate",
  ].map((name) => ({ "@type": "EducationalOccupationalCredential", name })),
  sameAs: ["https://www.linkedin.com/in/andreea-p%C4%83curar-1a7b8924b/"],
};

/**
 * Names the site itself, which is what lets a search engine show the brand
 * rather than the bare domain above a result.
 */
const websiteNode = {
  "@type": "WebSite",
  "@id": `${site.origin}/#website`,
  name: site.name,
  url: `${site.origin}/`,
  inLanguage: ["en", "ro"],
  publisher: { "@id": BUSINESS_ID },
};

/** The business and its founder, described together so the ids resolve. */
export const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [businessNode, personNode],
};

export const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [businessNode, personNode, websiteNode],
};

const AREA_SERVED = {
  en: businessNode.areaServed,
  ro: ["Statele Unite", "Regatul Unit", "Uniunea Europeană"],
};

/** `path` is the address of the page in the language it is written in. */
export function serviceSchema(service, path) {
  const lang = languageOf(path);
  const url = `${site.origin}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.headline,
    serviceType: service.name,
    url,
    description: service.metaDescription,
    provider: businessRef,
    areaServed: AREA_SERVED[lang],
    // A Service has no inLanguage of its own; the page about it does.
    mainEntityOfPage: { "@type": "WebPage", "@id": url, inLanguage: lang },
  };
}

/** The trail to a page: `items` are { label, to }, the last one without `to`. */
export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.to ? { item: `${site.origin}${c.to}` } : {}),
    })),
  };
}

export function faqSchema(faqs, lang) {
  if (!faqs?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function reviewSchema(reviews, summary) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.origin,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: summary.value,
      bestRating: summary.best,
      reviewCount: summary.count,
    },
    review: reviews.map((r) => ({
      "@type": "Review",
      reviewBody: r.quote,
      datePublished: r.date,
      author: { "@type": "Person", name: r.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: String(r.rating),
        bestRating: "5",
      },
    })),
  };
}

/** `role` is the job title in the language of the page. */
export function personSchema(role) {
  return {
    "@context": "https://schema.org",
    ...personNode,
    jobTitle: role,
    email: site.email,
    worksFor: businessRef,
    knowsAbout: [
      "Email marketing",
      "SMS marketing",
      "Customer lifetime value",
      "Marketing automation",
      "Email deliverability",
    ],
  };
}
