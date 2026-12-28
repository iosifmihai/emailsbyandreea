import { Link, useLocation } from "react-router-dom";
import { switchPath } from "../../data/routeMap";
import { useI18n } from "../../lib/i18n";
import "./LanguageSwitcher.css";

// Each language is named in itself, so its own readers recognise it.
const LANGUAGES = [
  { code: "en", short: "EN", name: "English" },
  { code: "ro", short: "RO", name: "Română" },
];

/**
 * EN / RO. Leads to the same page in the other language, or to that language's
 * homepage while the page has no counterpart (see data/routeMap.js).
 */
export default function LanguageSwitcher({ className = "" }) {
  const { pathname } = useLocation();
  const { lang, copy } = useI18n();

  return (
    <div
      className={["lang", className].filter(Boolean).join(" ")}
      role="group"
      aria-label={copy.ui.global.language}
    >
      {LANGUAGES.map(({ code, short, name }) => {
        const label = (
          <>
            {short}
            <span className="visually-hidden">, {name}</span>
          </>
        );
        return code === lang ? (
          <span key={code} className="lang__item is-active" lang={code} aria-current="true">
            {label}
          </span>
        ) : (
          <Link
            key={code}
            to={switchPath(pathname, code)}
            className="lang__item"
            lang={code}
            hrefLang={code}
          >
            {label}
          </Link>
        );
      })}
    </div>
  );
}
