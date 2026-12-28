import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { gaPageView, loadGoogleTag } from "../../lib/googleTag";
import { useI18n } from "../../lib/i18n";
import { getConsent, loadPixel, setConsent, track } from "../../lib/metaPixel";
import "./CookieConsent.css";

/**
 * Asks once for cookies, starts the Meta Pixel and the Google tag on
 * "Accept" and reports a PageView on every route change (the SPA never
 * reloads). Google's page views come from <Seo>; this only sends the first.
 */
export default function CookieConsent() {
  const { pathname } = useLocation();
  const { copy, path } = useI18n();
  const { cookie } = copy.ui;
  const [choice, setChoice] = useState(null);
  const [ready, setReady] = useState(false);

  // Read the stored choice only in the browser, after hydration.
  useEffect(() => {
    const stored = getConsent();
    setChoice(stored);
    if (stored === "granted") {
      loadPixel();
      loadGoogleTag();
      gaPageView();
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (choice === "granted") track("PageView");
  }, [pathname, choice]);

  if (!ready || choice) return null;

  const decide = (value) => {
    setConsent(value);
    setChoice(value);
    if (value === "granted") {
      loadGoogleTag();
      gaPageView();
    }
  };

  return (
    <div className="cookie" role="dialog" aria-label={cookie.label}>
      <p className="cookie__text">
        {cookie.text} <Link to={path("/cookie-policy")}>{cookie.policy}</Link>.
      </p>
      <div className="cookie__actions">
        <button type="button" className="btn btn--ghost" onClick={() => decide("denied")}>
          {cookie.decline}
        </button>
        <button type="button" className="btn btn--solid" onClick={() => decide("granted")}>
          {cookie.accept}
        </button>
      </div>
    </div>
  );
}
