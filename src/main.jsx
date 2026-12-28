import { StrictMode, Suspense, lazy } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { languageOf } from "./data/routeMap";
import { applyBuiltCopy, loadCopy } from "./lib/copy";
import { matchRoute } from "./routes";
import "./styles/global.css";

/* The editor is opened with ?edit=1 and reaches nobody else: its code is a
   separate chunk that a visitor never downloads. */
const editing = new URLSearchParams(window.location.search).has("edit");
const EditMode = editing ? lazy(() => import("./components/edit/EditMode")) : null;

const container = document.getElementById("root");
const { pathname } = window.location;
const route = matchRoute(pathname);

/**
 * Whether #root holds this address's own markup. The host answers any
 * address without a file, including an article published since the last build,
 * with the 404 file, so the canonical link says which page it really is.
 * That one file is in English: a wrong address under /ro is rendered afresh,
 * in Romanian, rather than hydrated over words that differ.
 */
function hasOwnMarkup() {
  const canonical = document.head.querySelector('link[rel="canonical"][data-seo]');
  if (!container.firstElementChild || !canonical) return false;
  const trim = (path) => path.replace(/\/+$/, "");
  const builtFor = trim(new URL(canonical.href).pathname);
  return (
    builtFor === trim(pathname) ||
    (builtFor === "/404" && route.path === "*" && languageOf(pathname) === "en")
  );
}

/* Without the editor the app is an only child, as it is in entry-server: an
   empty sibling would be enough to change the ids useId generates. */
function tree(onReady) {
  const app = (
    <BrowserRouter>
      <App onReady={onReady} />
    </BrowserRouter>
  );
  return (
    <StrictMode>
      {EditMode ? (
        <>
          {app}
          <Suspense fallback={null}>
            <EditMode />
          </Suspense>
        </>
      ) : (
        app
      )}
    </StrictMode>
  );
}

/* A chunk that fails here is asked for again, by React.lazy, when it renders. */
const preloadPage = () => route.Page.preload?.().catch(() => {});

/**
 * Prerendered pages are hydrated: React adopts the finished HTML instead of
 * replacing it, so nothing on screen moves. That needs a first render identical
 * to the build's, hence the page's module is loaded beforehand (no Suspense
 * fallback) and the wording is the one the build used. Text saved since then is
 * fetched once the page is hydrated and rendered as an ordinary update.
 */
async function hydrate() {
  applyBuiltCopy();
  await preloadPage();
  let root;
  await new Promise((onReady) => {
    root = hydrateRoot(container, tree(onReady));
  });
  await loadCopy();
  root.render(tree());
}

/**
 * Everything else (the editor, the dev server, an address with no file of its
 * own) starts from scratch. Saved text is written into the content modules
 * before the first render; a slow or unreachable CMS is not allowed to hold the
 * site up, so loadCopy gives the network a short window and then settles for
 * the cached copy or the wording built into the code.
 */
async function mount() {
  await loadCopy({ editing });
  await preloadPage();
  createRoot(container).render(tree());
}

if (!editing && hasOwnMarkup()) hydrate();
else mount();
