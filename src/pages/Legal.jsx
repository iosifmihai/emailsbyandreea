import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import CtaBand from "../components/ui/CtaBand";
import { Reveal } from "../components/ui/Reveal";
import { business, site } from "../data/site";
import { useI18n } from "../lib/i18n";
import { Seo } from "../lib/seo";
import NotFound from "./NotFound";
import "./Legal.css";

function CookieTable({ group }) {
  const { ui } = useI18n().copy;
  return (
    <div className="lgl__cookies">
      <h3 className="lgl__cookieh">{group.name}</h3>
      <p className="lgl__cookienote">{group.note}</p>
      <div className="lgl__tablewrap">
        <table className="lgl__table">
          <thead>
            <tr>
              <th scope="col">{ui.legal.colName}</th>
              <th scope="col">{ui.legal.colPurpose}</th>
              <th scope="col">{ui.legal.colProvider}</th>
              <th scope="col">{ui.legal.colType}</th>
              <th scope="col">{ui.legal.colExpires}</th>
            </tr>
          </thead>
          <tbody>
            {group.rows.map((r) => (
              <tr key={r.name}>
                <td>
                  <code>{r.name}</code>
                </td>
                <td>{r.purpose}</td>
                <td>
                  {r.provider}
                  {r.service && (
                    <span className="lgl__svc">{r.service}</span>
                  )}
                </td>
                <td>{r.type}</td>
                <td>{r.expires}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Legal({ slug }) {
  const { copy, path } = useI18n();
  const { legal, ui } = copy;
  const page = legal.find((p) => p.slug === slug);
  if (!page) return <NotFound />;

  return (
    <>
      <Seo
        title={page.metaTitle}
        description={page.metaDescription}
        path={path(`/${page.slug}`)}
      />

      <PageHero
        eyebrow={ui.legal.eyebrow}
        title={page.title}
        crumbs={[{ label: page.title }]}
        meta={page.updated && <p className="lgl__updated">{page.updated}</p>}
      />

      <article className="section lgl">
        <div className="shell lgl__grid">
          {/* section index, the policies are long, so they get contents */}
          <nav className="lgl__toc" aria-label={ui.legal.tocLabel}>
            <p className="label label--tight">{ui.legal.contents}</p>
            <ol>
              {page.sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#s-${i}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="lgl__body">
            {ui.legal.translationNote && (
              <p className="lgl__translation">
                {ui.legal.translationNote}{" "}
                <Link to={`/${page.slug}`} hrefLang="en">
                  {ui.legal.translationLink}
                </Link>
                .
              </p>
            )}

            {page.intro?.map((p) => (
              <Reveal key={p.slice(0, 26)}>
                <p className="lgl__intro">{p}</p>
              </Reveal>
            ))}

            {page.sections.map((s, i) => (
              <Reveal as="section" key={s.title} id={`s-${i}`} className="lgl__section">
                <h2 className="lgl__h2">
                  {s.title}
                </h2>
                {s.paragraphs.map((p) => (
                  <p key={p.slice(0, 26)}>{p}</p>
                ))}
                {s.cookieGroups?.map((g) => (
                  <CookieTable key={g.name} group={g} />
                ))}
              </Reveal>
            ))}

            {page.showBusiness && (
              <p className="lgl__contact">
                {ui.global.businessDetails}: {business.name}, {business.taxId}
              </p>
            )}

            <p className="lgl__contact">
              {ui.legal.questionsNote}{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </article>

      <CtaBand
        title={ui.legal.closingTitle}
        copy={ui.legal.closingCopy}
        cta={{ label: ui.legal.closingCta, to: "/contact" }}
        tone="paper"
      />
    </>
  );
}
