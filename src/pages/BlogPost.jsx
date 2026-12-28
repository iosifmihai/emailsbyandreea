import { Link, useParams } from "react-router-dom";
import { PortableText } from "@portabletext/react";
import CtaBand from "../components/ui/CtaBand";
import JournalLinks from "../components/ui/JournalLinks";
import NotFound from "./NotFound";
import { Reveal } from "../components/ui/Reveal";
import { Arrow } from "../components/ui/Arrow";
import { formatDate, useI18n } from "../lib/i18n";
import { relatedServicesFor } from "../lib/relatedServices";
import { QUERIES, imageAlt, imageUrl, useSanity } from "../lib/sanity";
import { Seo, businessRef, personRef } from "../lib/seo";
import { site } from "../data/site";
import "./ServiceDetail.css"; // the .svc__rel* cards
import "./Blog.css";
import { ui } from "../data/ui";

/** Images inside the article body render through the same CDN helper. */
const components = {
  types: {
    image: ({ value }) => {
      const src = imageUrl(value, { width: 1400 });
      if (!src) return null;
      return (
        <figure className="post__figure">
          <img src={src} alt={imageAlt(value)} loading="lazy" />
          {value.caption && <figcaption>{value.caption}</figcaption>}
        </figure>
      );
    },
  },
};

/* Keyed by slug, so following a link from one article to another starts fresh
   instead of showing the previous article while the next one loads. */
export default function BlogPost() {
  const { slug } = useParams();
  return <Article key={slug} slug={slug} />;
}

function Article({ slug }) {
  const { data: post, status } = useSanity(QUERIES.postBySlug, { slug });

  if (status === "loading" || status === "off") {
    return (
      <div className="post post--pending">
        <div className="shell">
          <p className="blog__state">
            {status === "off" ? "The journal isn't connected yet." : "Loading…"}
          </p>
        </div>
      </div>
    );
  }
  if (status === "ready" && !post) return <NotFound />;
  if (status === "error") {
    return (
      <div className="post post--pending">
        <div className="shell">
          <p className="blog__state">{ui.blog.postFailed}</p>
        </div>
      </div>
    );
  }

  return (
    <ArticleView
      post={post}
      here={`/blog/${post.slug}`}
      body={<PortableText value={post.body} components={components} />}
      services={relatedServicesFor(post)}
      journal={{ title: ui.blog.otherArticles, exclude: post.slug }}
      closing={{
        title: "Data. Strategy. Results.",
        copy: "Let's discuss how to integrate high-performance email architecture into your brand's ecosystem.",
        cta: { label: "Contact Me", to: "/contact" },
      }}
    />
  );
}

/**
 * The layout of an article in either language; RoArticle.jsx uses it too.
 * `here` is the article's address, `body` its rendered text and `breadcrumb`
 * the optional structured data for its place in the site.
 */
export function ArticleView({ post, here, body, services, breadcrumb, journal, closing }) {
  const { lang, copy, path } = useI18n();
  const { ui } = copy;

  // width only, so the banner is never cropped; the share image keeps its
  // 1200x630 crop because social platforms expect that ratio
  const hero = imageUrl(post.thumbnail, { width: 1600 });
  const share = imageUrl(post.ogImage || post.thumbnail, { width: 1200, height: 630 });

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    datePublished: post.publishedAt,
    dateModified: post._updatedAt || post.publishedAt,
    description: post.metaDescription || post.excerpt || undefined,
    image: share || undefined,
    inLanguage: lang,
    author: personRef,
    publisher: businessRef,
    mainEntityOfPage: `${site.origin}${here}`,
  };

  return (
    <>
      <Seo
        title={post.metaTitle || post.title}
        description={post.metaDescription || post.excerpt || ""}
        path={here}
        image={share || undefined}
        type="article"
        noindex={post.noindex}
        jsonLd={breadcrumb ? [articleSchema, breadcrumb] : articleSchema}
        article={{ published: post.publishedAt, modified: post._updatedAt }}
      />

      <article className="post">
        <header className="post__head">
          <div className="shell">
            <nav className="post__crumbs" aria-label={ui.global.breadcrumb}>
              <Link to={path("/blog")}>{ui.blog.eyebrow}</Link>
            </nav>
            <div className="post__meta">
              {post.publishedAt && (
                <time dateTime={post.publishedAt}>{formatDate(post.publishedAt, lang)}</time>
              )}
              {post.tags?.map((t) => (
                <span key={t} className="blog__tag">
                  {t}
                </span>
              ))}
            </div>
            <h1 className="post__title">{post.title}</h1>
            {post.excerpt && <p className="post__lead">{post.excerpt}</p>}
            <p className="post__byline">
              {ui.blog.by}{" "}
              <Link to={path("/about")} rel="author">
                {site.person}
              </Link>
            </p>
          </div>
        </header>

        {hero && (
          <div className="shell">
            <div className="post__hero">
              <img
                src={hero}
                alt={imageAlt(post.thumbnail, post.title)}
                fetchPriority="high"
              />
            </div>
          </div>
        )}

        <div className="shell">
          <div className="post__body">{body}</div>

          <aside className="post__author" aria-labelledby="author-h">
            <h2 id="author-h" className="label">
              <span>{ui.blog.authorLabel}</span>
            </h2>
            <p className="body-copy">{ui.blog.authorBio}</p>
            <Link to={path("/about")} className="arrow-link">
              <span>{ui.blog.authorLink}</span>
              <Arrow />
            </Link>
          </aside>

          <p className="post__back">
            <Link to={path("/blog")} className="arrow-link">
              <span>{ui.blog.allArticles}</span>
              <Arrow />
            </Link>
          </p>
        </div>
      </article>

      <section className="section--tight svc__related band-sand" aria-labelledby="rel-h">
        <div className="shell">
          <Reveal>
            <h2 id="rel-h" className="label label--tight svc__relh">
              <span>{ui.blog.relatedServices}</span>
            </h2>
          </Reveal>
          <ul className="svc__relgrid">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={i * 70}>
                <Link to={path(`/services/${s.slug}`)} className="svc__relcard">
                  <h3>{s.name}</h3>
                  <p>{s.summary}</p>
                  <span className="svc__relgo" aria-hidden="true">
                    <Arrow size={14} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <JournalLinks {...journal} />

      <CtaBand {...closing} tone="navy" />
    </>
  );
}
