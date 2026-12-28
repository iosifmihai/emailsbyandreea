import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import Faq from "../components/ui/Faq";
import CtaBand from "../components/ui/CtaBand";
import { Reveal } from "../components/ui/Reveal";
import { Arrow } from "../components/ui/Arrow";
import { certificates } from "../data/credentials";
import { fill, useI18n } from "../lib/i18n";
import { Seo, faqSchema, serviceSchema } from "../lib/seo";
import "./ServiceDetail.css";
import "./About.css"; // the certificate grid

const PATH = "/services/klaviyo-audit";

/** The Klaviyo audit page. English only, laid out like a service. */
export default function KlaviyoAudit() {
  const { lang, copy, path } = useI18n();
  const { klaviyoAuditPage: page, services, ui } = copy;
  const related = page.related
    .map((slug) => services.find((s) => s.slug === slug))
    .filter(Boolean);

  return (
    <>
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        path={PATH}
        jsonLd={[serviceSchema(page, PATH), faqSchema(page.faqs, lang)]}
      />

      <PageHero
        eyebrow={page.eyebrow}
        title={page.headline}
        lead={page.intro}
        crumbs={[{ label: ui.services.crumb, to: path("/services") }, { label: page.name }]}
      />

      <div className="svc">
        {/* what is checked */}
        <section className="section band-paper-deep" aria-labelledby="checks-h">
          <div className="shell">
            <div className="sec-head svc__inclhead">
              <Reveal>
                <p className="label">
                  <span>{page.checks.label}</span>
                </p>
              </Reveal>
              <div className="sec-head__body">
                <Reveal>
                  <h2 id="checks-h" className="svc__h2">
                    {page.checks.heading}
                  </h2>
                </Reveal>
              </div>
            </div>
            <ul className="svc__incl">
              {page.checks.items.map((item, i) => (
                <Reveal as="li" key={item.title} className="svc__inclitem" delay={i * 55}>
                  <h3 className="svc__incltitle">{item.title}</h3>
                  <p className="svc__inclcopy">{item.copy}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* what the client receives */}
        <section className="section" aria-labelledby="deliv-h">
          <div className="shell sec-head">
            <Reveal>
              <p className="label">
                <span>{page.deliverables.label}</span>
              </p>
            </Reveal>
            <div className="sec-head__body">
              <Reveal>
                <h2 id="deliv-h" className="svc__h2">
                  {page.deliverables.heading}
                </h2>
              </Reveal>
              <ul className="svc__delivlist">
                {page.deliverables.points.map((p, i) => (
                  <Reveal as="li" key={p.slice(0, 26)} delay={i * 60}>
                    <span>{p}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* who it is for */}
        <section className="section band-paper-deep" aria-labelledby="fit-h">
          <div className="shell sec-head">
            <Reveal>
              <p className="label">
                <span>{page.fit.label}</span>
              </p>
            </Reveal>
            <div className="sec-head__body">
              <Reveal>
                <h2 id="fit-h" className="svc__h2">
                  {page.fit.heading}
                </h2>
              </Reveal>
              <ul className="svc__delivlist">
                {page.fit.points.map((p, i) => (
                  <Reveal as="li" key={p.slice(0, 26)} delay={i * 60}>
                    <span>{p}</span>
                  </Reveal>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* timing and steps */}
        <section className="section" aria-labelledby="process-h">
          <div className="shell sec-head">
            <Reveal>
              <p className="label">
                <span>{page.process.label}</span>
              </p>
            </Reveal>
            <div className="sec-head__body">
              <Reveal>
                <h2 id="process-h" className="svc__h2">
                  {page.process.heading}
                </h2>
              </Reveal>
              <ol className="svc__delivlist">
                {page.process.steps.map((s, i) => (
                  <Reveal as="li" key={s.title} delay={i * 60}>
                    <h3 className="svc__incltitle">{s.title}</h3>
                    <p>{s.copy}</p>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* the Klaviyo certificates */}
        <section className="section band-paper-deep" aria-labelledby="creds-h">
          <div className="shell">
            <div className="sec-head svc__inclhead">
              <Reveal>
                <p className="label">
                  <span>{page.credentials.label}</span>
                </p>
              </Reveal>
              <div className="sec-head__body">
                <Reveal>
                  <h2 id="creds-h" className="svc__h2">
                    {page.credentials.heading}
                  </h2>
                </Reveal>
                <Reveal delay={90}>
                  <p className="svc__para">{page.credentials.copy}</p>
                </Reveal>
              </div>
            </div>
            <ul className="abt__certs">
              {certificates.map((c, i) => (
                <Reveal as="li" key={c.name} className="abt__cert" delay={i * 80}>
                  <img
                    src={c.image}
                    alt={fill(ui.about.certificateAlt, { name: c.name })}
                    width="300"
                    height="232"
                    loading="lazy"
                  />
                  <p>{c.name}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      </div>

      <Faq items={page.faqs} title={page.faqTitle} />

      {/* the general audit and the services that follow from it */}
      <section className="section--tight svc__related band-sand" aria-labelledby="rel-h">
        <div className="shell">
          <Reveal>
            <h2 id="rel-h" className="label label--tight svc__relh">
              <span>{page.relatedLabel}</span>
            </h2>
          </Reveal>
          <ul className="svc__relgrid">
            {related.map((r, i) => (
              <Reveal as="li" key={r.slug} delay={i * 70}>
                <Link to={path(`/services/${r.slug}`)} className="svc__relcard">
                  <h3>{r.name}</h3>
                  <p>{r.summary}</p>
                  <span className="svc__relgo" aria-hidden="true">
                    <Arrow size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
          <p className="svc__relall">
            <Link to={path("/services")} className="arrow-link">
              <span>{ui.global.allServices}</span>
              <Arrow />
            </Link>
          </p>
        </div>
      </section>

      <CtaBand
        title={page.closing.title}
        copy={page.closing.copy}
        cta={page.closing.cta}
        tone="navy"
      />
    </>
  );
}
