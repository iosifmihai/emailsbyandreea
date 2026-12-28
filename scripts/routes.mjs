/**
 * The one list of the site's addresses.
 *
 * Both the sitemap and the prerenderer read it, so a new service or a new
 * article cannot end up in one and be missing from the other. The exception is
 * a route marked `sitemap: false`, which is prerendered but not listed: use it
 * for a page that renders noindex.
 */
import { services } from "../src/data/services.js";
import { legalPages } from "../src/data/legal.js";
import { miniAudit } from "../src/data/miniAudit.js";
import { roArticlePath, roArticles } from "../src/data/roArticles.js";
import { publishedPairs } from "../src/data/routeMap.js";

export const ORIGIN = "https://emailsbyandreea.com";

/* Vercel supplies these to the build directly. Locally they are in .env,
   which Node reads only when asked. */
try {
  process.loadEnvFile();
} catch {
  /* no .env here, which is how it is on the deploy */
}

const PROJECT_ID = process.env.VITE_SANITY_PROJECT_ID || process.env.SANITY_PROJECT_ID || "";
const DATASET = process.env.VITE_SANITY_DATASET || process.env.SANITY_DATASET || "production";

const pages = [
  { path: "/", priority: "1.0", changefreq: "monthly" },
  { path: "/services", priority: "0.9", changefreq: "monthly" },
  ...services.map((s) => ({
    path: `/services/${s.slug}`,
    priority: "0.8",
    changefreq: "monthly",
  })),
  { path: "/services/klaviyo-audit", priority: "0.8", changefreq: "monthly" },
  { path: "/about", priority: "0.7", changefreq: "yearly" },
  { path: "/blog", priority: "0.8", changefreq: "weekly" },
  { path: "/reviews", priority: "0.7", changefreq: "monthly" },
  { path: "/contact", priority: "0.8", changefreq: "yearly" },
  { path: miniAudit.path, priority: "0.7", changefreq: "weekly", sitemap: miniAudit.open },
  { path: "/ro/specialist-themarketer", priority: "0.8", changefreq: "monthly" },
  ...legalPages.map((p) => ({
    path: `/${p.slug}`,
    priority: "0.3",
    changefreq: "yearly",
  })),
];

/* Romanian articles are in the code, not in the CMS. */
const romanianArticles = roArticles.map((a) => ({
  path: roArticlePath(a),
  priority: "0.6",
  changefreq: "monthly",
  lastmod: a.date,
}));

/* Any other published Romanian page is listed with the settings of its English
   pair. */
const romanianPages = publishedPairs
  .filter(({ ro }) => !romanianArticles.some((a) => a.path === ro))
  .map(({ en, ro }) => ({
    ...pages.find((p) => p.path === en),
    path: ro,
  }));

export const staticRoutes = [...pages, ...romanianPages, ...romanianArticles];

/**
 * Published articles, straight from the CMS. Those marked noindex are built
 * too, since an address without a file is a 404, but stay out of the sitemap.
 *
 * A build with no network, or before the CMS exists, simply gets none: they
 * are left out of this run's sitemap, and their addresses answer 404 until a
 * build that can reach the CMS. An article published after the build needs a
 * new one for the same reason (see "A note on freshness" in the README).
 */
export async function blogRoutes() {
  if (!PROJECT_ID) return [];

  const query = `*[_type == "blogPost" && !(_id in path("drafts.**"))]
    | order(publishedAt desc){ "slug": slug.current, publishedAt, _updatedAt, noindex }`;

  try {
    const url =
      `https://${PROJECT_ID}.apicdn.sanity.io/v2024-01-01/data/query/${DATASET}` +
      `?query=${encodeURIComponent(query)}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!res.ok) throw new Error(`Sanity responded ${res.status}`);
    const { result } = await res.json();

    return (result ?? [])
      .filter((p) => p.slug)
      .map((p) => ({
        path: `/blog/${p.slug}`,
        priority: "0.6",
        changefreq: "monthly",
        lastmod: (p._updatedAt || p.publishedAt || "").slice(0, 10) || undefined,
        sitemap: !p.noindex,
      }));
  } catch (err) {
    console.warn(`  articles skipped: ${err.message}`);
    return [];
  }
}

export async function allRoutes() {
  return [...staticRoutes, ...(await blogRoutes())];
}
