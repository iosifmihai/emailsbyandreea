import { Link } from "react-router-dom";
import { Arrow } from "../components/ui/Arrow";
import { useI18n } from "../lib/i18n";
import { Seo } from "../lib/seo";
import "./NotFound.css";

export default function NotFound() {
  const { lang, copy, path } = useI18n();
  const { services, ui } = copy;

  return (
    <>
      <Seo
        title={ui.notFound.metaTitle}
        description={ui.notFound.metaDescription}
        path={lang === "ro" ? "/ro/404" : "/404"}
        noindex
      />

      <section className="nf">
        <div className="shell nf__inner">
          <p className="label nf__label">
            <span>{ui.notFound.label}</span>
          </p>
          <h1 className="nf__h">{ui.notFound.heading}</h1>
          <p className="lead nf__lead">
            {ui.notFound.copy}
          </p>

          <div className="btn-row nf__actions">
            <Link to={path("/")} className="btn btn--solid">
              <span>{ui.notFound.back}</span>
              <Arrow className="btn__arrow" />
            </Link>
            <Link to={path("/contact")} className="arrow-link">
              <span>{ui.global.contactMe}</span>
              <Arrow />
            </Link>
          </div>

          <div className="nf__services">
            <p className="label">{ui.global.allServices}</p>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={path(`/services/${s.slug}`)}>
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
