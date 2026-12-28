import { Suspense, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import CookieConsent from "./components/layout/CookieConsent";
import { useI18n } from "./lib/i18n";
import { routes } from "./routes";

/** Sends every navigation back to the top, unless it targets an anchor. */
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}

/** Reports that the page inside the Suspense boundary is mounted: React
 *  hydrates a boundary after the header and footer around it. */
function PageReady({ onReady }) {
  useEffect(() => {
    onReady?.();
  }, [onReady]);
  return null;
}

export default function App({ onReady }) {
  const { lang, copy } = useI18n();

  // The HTML file already states its language; this follows later navigation.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <>
      <a href="#main" className="skip-link">
        {copy.ui.global.skipLink}
      </a>

      <ScrollToTop />
      <Header />

      <main id="main">
        {/* Holds roughly a viewport of height while a route chunk arrives, so
            the header and footer don't jump together. */}
        <Suspense fallback={<div className="route-pending" aria-busy="true" />}>
          <Routes>
            {routes.map(({ path, Page, props }) => (
              <Route key={path} path={path} element={<Page {...props} />} />
            ))}
          </Routes>
          <PageReady onReady={onReady} />
        </Suspense>
      </main>

      <Footer />
      <CookieConsent />
    </>
  );
}
