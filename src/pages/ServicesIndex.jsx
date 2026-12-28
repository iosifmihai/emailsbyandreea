import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Faq from "../components/ui/Faq";
import CtaBand from "../components/ui/CtaBand";
import { Reveal } from "../components/ui/Reveal";
import { Arrow } from "../components/ui/Arrow";
import { useI18n } from "../lib/i18n";
import { Seo, faqSchema } from "../lib/seo";
import "./ServicesIndex.css";

/** The services overview in either language. */
export default function ServicesIndex() {
  const { lang, copy, path } = useI18n();
  const { commercialTerms, pillars, services, servicesPage, ui } = copy;

  return (
    <>
      <Seo
        title={servicesPage.metaTitle}
        description={servicesPage.metaDescription}
        path={path("/services")}
        jsonLd={faqSchema(servicesPage.faqs, lang)}
      />

      <PageHero
        eyebrow={ui.global.emailServices}
        title={servicesPage.heading}
        lead={servicesPage.intro}
        crumbs={[{ label: ui.services.crumb }]}
      />

      {/* positioning */}
      <section className="section--tight svcidx__pos">
        <div className="shell sec-head">
          <Reveal>
            <p className="label">
              <span>{ui.services.whoLabel}</span>
            </p>
          </Reveal>
          <div className="sec-head__body">
            <Reveal>
              <h2 className="svcidx__posh">{servicesPage.positioning.heading}</h2>
            </Reveal>
            <Reveal delay={90}>
              <p className="lead">{servicesPage.positioning.copy}</p>
            </Reveal>
            <div className="svcidx__posgrid">
              {servicesPage.positioning.points.map((p, i) => (
                <Reveal key={p.title} className="svcidx__pospoint" delay={140 + i * 90}>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* four pillars, each holding its own services */}
      <section className="section band-paper-deep" aria-labelledby="pillars-h">
        <div className="shell">
          <div className="sec-head svcidx__pillhead">
            <Reveal>
              <p className="label">
                <span>{ui.services.structureLabel}</span>
              </p>
            </Reveal>
            <div className="sec-head__body">
              <Reveal>
                <h2 id="pillars-h">{servicesPage.pillarsIntro.heading}</h2>
              </Reveal>
              <Reveal delay={90}>
                <p className="lead">{servicesPage.pillarsIntro.copy}</p>
              </Reveal>
            </div>
          </div>

          <div className="pillars">
            {pillars.map((p, i) => (
              <Reveal as="article" key={p.n} className="pillar" delay={i * 80}>
                <div className="pillar__head">
                  <h3 className="pillar__title">{p.title}</h3>
                </div>
                <div className="pillar__body">
                  <p className="pillar__copy">{p.copy}</p>
                  <ul className="pillar__services">
                    {p.slugs.map((slug) => {
                      const s = services.find((item) => item.slug === slug);
                      return (
                        <li key={slug}>
                          <Link to={path(`/services/${slug}`)} className="pillar__link">
                            <span className="pillar__linkname">{s.name}</span>
                            <Arrow size={13} />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="pillar__core">
                    <span>{ui.services.coreLabel}</span> {p.core}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* full index */}
      <section className="section--tight svcidx__all" aria-labelledby="all-h">
        <div className="shell">
          <Reveal>
            <h2 id="all-h" className="label label--tight svcidx__allh">
              <span>{ui.services.allLabel}</span>
            </h2>
          </Reveal>
          <ol className="svcidx__grid">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 45}>
                <Link to={path(`/services/${s.slug}`)} className="svcidx__card">
                  <h3 className="svcidx__cardname">{s.name}</h3>
                  <p className="svcidx__cardsum">{s.summary}</p>
                  <span className="svcidx__cardgo" aria-hidden="true">
                    <Arrow size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ol>
          {servicesPage.specialist && (
            <p className="svcidx__more">
              <Link to={path(servicesPage.specialist.to)} className="arrow-link">
                <span>{servicesPage.specialist.label}</span>
                <Arrow />
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* prices and conditions */}
      <section className="section--tight" aria-labelledby="terms-h">
        <div className="shell sec-head">
          <Reveal>
            <p className="label">
              <span>{commercialTerms.label}</span>
            </p>
          </Reveal>
          <div className="sec-head__body">
            <Reveal>
              <h2 id="terms-h" className="svcidx__posh">
                {commercialTerms.heading}
              </h2>
            </Reveal>
            <div className="svcidx__posgrid svcidx__posgrid--terms">
              {commercialTerms.points.map((p, i) => (
                <Reveal key={p.title} className="svcidx__pospoint" delay={90 + i * 90}>
                  <h3>{p.title}</h3>
                  <p>{p.copy}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Faq items={servicesPage.faqs} title={ui.services.indexFaqTitle} />

      <CtaBand
        title={servicesPage.closing.heading}
        copy={servicesPage.closing.copy}
        cta={servicesPage.closing.cta}
        tone="navy"
      />
    </>
  );
}
