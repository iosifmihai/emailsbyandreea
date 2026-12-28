import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { useI18n } from "../../lib/i18n";
import "./Marquee.css";

function Track({ terms, hidden = false }) {
  return (
    <div className="mq__track" aria-hidden={hidden || undefined}>
      {terms.map((t) => (
        <span key={t} className="mq__item">
          <span className="mq__word">{t}</span>
          <span className="mq__dot" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

/**
 * A slow band of outlined display type. It carries no information the page
 * needs, so under reduced motion it simply stops rather than being replaced.
 */
export default function Marquee() {
  const reduced = usePrefersReducedMotion();
  const terms = useI18n().copy.ui.home.marquee;
  return (
    <div className={`mq${reduced ? " mq--static" : ""}`} role="presentation">
      <Track terms={terms} />
      {!reduced && <Track terms={terms} hidden />}
    </div>
  );
}
