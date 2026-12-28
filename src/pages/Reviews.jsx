import PageHero from "../components/layout/PageHero";
import CtaBand from "../components/ui/CtaBand";
import { Reveal } from "../components/ui/Reveal";
import { homeTestimonials, ratingSummary, reviewArchive } from "../data/testimonials";
import { fill, formatDate, useI18n } from "../lib/i18n";
import { useReviews } from "../lib/sanity";
import { Seo, reviewSchema } from "../lib/seo";
import "./Reviews.css";

function Stars({ count, outOf }) {
  return (
    <span className="rvw__stars">
      <span className="visually-hidden">
        {count} {outOf}
      </span>
      {Array.from({ length: count }, (_, i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 16 16" aria-hidden="true">
          <path
            d="M8 1.4 10 5.9l4.9.5-3.7 3.3 1.1 4.8L8 12l-4.3 2.5 1.1-4.8L1.1 6.4 6 5.9z"
            fill="currentColor"
          />
        </svg>
      ))}
    </span>
  );
}

// Dated archive entries first, then the three quoted on the homepage. Used
// only until the CMS has reviews of its own.
const fallbackEntries = [
  ...reviewArchive.map((r) => ({ ...r, meta: r.focus, sub: r.dateLabel })),
  ...homeTestimonials.map((t) => ({ ...t, meta: t.industry, sub: null })),
];

export default function Reviews() {
  const { lang, copy, path } = useI18n();
  const { reviewsPage, ui } = copy;
  const { starsOutOf } = ui.home;
  // Quoted verbatim, so on the Romanian page the reviews stay in English.
  const quoteLang = lang === "en" ? undefined : "en";
  const entries = useReviews(fallbackEntries);
  const summary = { ...ratingSummary, count: entries.length || ratingSummary.count };

  return (
    <>
      <Seo
        title={reviewsPage.metaTitle}
        description={reviewsPage.metaDescription}
        path={path("/reviews")}
        jsonLd={reviewSchema(entries.filter((e) => e.date), summary)}
      />

      <PageHero
        eyebrow={reviewsPage.eyebrow}
        title={reviewsPage.heading}
        lead={reviewsPage.intro}
        crumbs={[{ label: ui.reviews.crumb }]}
        meta={
          <div className="rvw__summary">
            <p className="rvw__score">
              <span className="rvw__scoreval">{summary.value}</span>
              <span className="rvw__scoreof">/ {summary.best}</span>
            </p>
            <div className="rvw__summeta">
              <Stars count={5} outOf={starsOutOf} />
              <p>{fill(ui.reviews.summary, summary)}</p>
            </div>
          </div>
        }
      />

      <section className="section rvw" aria-label={ui.reviews.listLabel}>
        <div className="shell">
          {ui.reviews.originalLanguage && (
            <p className="rvw__lang">{ui.reviews.originalLanguage}</p>
          )}
          <ol className="rvw__list">
            {entries.map((e, i) => (
              <Reveal as="li" key={e.id} className="rvw__item" delay={(i % 3) * 70}>
                <figure>
                  <div className="rvw__head">
                    <Stars count={e.rating} outOf={starsOutOf} />
                  </div>
                  <blockquote className="rvw__quote" lang={quoteLang}>
                    <p>{e.quote}</p>
                  </blockquote>
                  <figcaption className="rvw__cite">
                    <span className="rvw__name">{e.name}</span>
                    <span className="rvw__meta" lang={quoteLang}>{e.meta}</span>
                    {e.sub && (
                      <time className="rvw__date" dateTime={e.date}>
                        {lang === "en" ? e.sub : formatDate(e.date, lang)}
                      </time>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ol>

          <Reveal className="rvw__note">
            <p>{fill(ui.reviews.note, { count: entries.length })}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        title={reviewsPage.closing.heading}
        copy={reviewsPage.closing.copy}
        cta={reviewsPage.closing.cta}
        tone="navy"
      />
    </>
  );
}
