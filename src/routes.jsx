import { lazy } from "react";
import { matchPath } from "react-router-dom";
import Home from "./pages/Home";
// Only the four paths are needed to declare routes — importing the full policy
// text here would drag every word of it into the initial bundle.
import { legalNav } from "./data/site";
import { publishedPairs } from "./data/routeMap";

/**
 * A page that loads on demand, unless `preload` fetched it before the first
 * render. React.lazy suspends once even when its module is already here, so a
 * preloaded page is rendered directly instead.
 */
function page(load) {
  let Page = lazy(load);
  const RoutePage = (props) => <Page {...props} />;
  RoutePage.preload = async () => {
    Page = (await load()).default;
  };
  return RoutePage;
}

const Legal = page(() => import("./pages/Legal"));

// Home ships in the initial bundle; every other route — and the long policy
// text that comes with it — loads on demand.
const pages = [
  { path: "/", Page: Home },
  { path: "/services", Page: page(() => import("./pages/ServicesIndex")) },
  // Before the :slug route: matchRoute takes the first match.
  { path: "/services/klaviyo-audit", Page: page(() => import("./pages/KlaviyoAudit")) },
  { path: "/services/:slug",Page: page(() => import("./pages/ServiceDetail")) },
  { path: "/about", Page: page(() => import("./pages/About")) },
  { path: "/reviews", Page: page(() => import("./pages/Reviews")) },
  { path: "/contact", Page: page(() => import("./pages/Contact")) },
  { path: "/blog", Page: page(() => import("./pages/Blog")) },
  { path: "/blog/:slug", Page: page(() => import("./pages/BlogPost")) },
  { path: "/ro/jurnal/:slug", Page: page(() => import("./pages/RoArticle")) },
  { path: "/mini-audit-black-friday", Page: page(() => import("./pages/MiniAudit")) },
  { path: "/ro/specialist-themarketer", Page: page(() => import("./pages/Specialist")) },
  ...legalNav.map((p) => ({
    path: p.to,
    Page: Legal,
    props: { slug: p.to.replace(/^\//, "") },
  })),
];

/* A Romanian address renders the same page component as its English pair; the
   component picks its words from the address (see lib/i18n.js). What the
   English address carries as a parameter, the slug, arrives as a prop.
   Romanian articles are left out: they have a route of their own above. */
const romanianPages = publishedPairs
  .filter(({ ro }) => !pages.some((r) => matchPath(r.path, ro)))
  .map(({ en, ro }) => {
    const english = pages.find((r) => matchPath(r.path, en));
    return {
      ...english,
      path: ro,
      props: { ...english.props, ...matchPath(english.path, en).params },
    };
  });

export const routes = [
  ...pages,
  ...romanianPages,
  { path: "*", Page: page(() => import("./pages/NotFound")) },
];

/** The route an address belongs to; the last one catches everything else. */
export const matchRoute = (pathname) => routes.find((r) => matchPath(r.path, pathname));
