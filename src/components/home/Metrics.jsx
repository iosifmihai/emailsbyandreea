import { metrics } from "../../data/credentials";
import { useCountUp } from "../../hooks/useCountUp";
import { useI18n } from "../../lib/i18n";
import { Reveal } from "../ui/Reveal";
import "./Metrics.css";

function Metric({ value, suffix, label }) {
  const [ref, current] = useCountUp(value);
  return (
    <div className="metric" ref={ref}>
      <p className="metric__figure">
        <span className="metric__num">{current}</span>
        <span className="metric__suffix">{suffix}</span>
      </p>
      <p className="metric__label">{label}</p>
    </div>
  );
}

export default function Metrics() {
  const { copy } = useI18n();
  const { ui } = copy;

  return (
    <section className="metrics" aria-labelledby="metrics-h">
      <div className="shell">
        <h2 id="metrics-h" className="label metrics__label">
          <span>{ui.home.metricsLabel}</span>
        </h2>

        <Reveal className="metrics__row">
          {/* one set of numbers for both languages; only the label is translated */}
          {metrics.map((m, i) => (
            <Metric key={m.label} {...m} label={copy.metrics[i].label} />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
