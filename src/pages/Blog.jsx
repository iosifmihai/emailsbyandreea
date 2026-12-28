import { Link } from "react-router-dom";
import PageHero from "../components/layout/PageHero";
import CtaBand from "../components/ui/CtaBand";
import { Reveal } from "../components/ui/Reveal";
import { Arrow } from "../components/ui/Arrow";
import { roArticlePath, roArticles } from "../data/roArticles";
import { formatDate, useI18n } from "../lib/i18n";
import { QUERIES, imageAlt, imageUrl, useSanity } from "../lib/sanity";
import { Seo } from "../lib/seo";
import "./Blog.css";

export default function Blog() {
  const { lang, copy, path } = useI18n();
  const { ui } = copy;
  const { data: posts, status } = useSanity(QUERIES.postList);
  // The Romanian index opens with the articles written in Romanian.
  const romanian =
    lang === "ro"
      ? roArticles.map((a) => ({
          ...a,
          _id: a.slug,
          to: roArticlePath(a),
          excerpt: a.metaDescription,
          publishedAt: a.date,
        }))
      : [];
  const articles = [...romanian, ...(posts ?? [])];

  return (
    <>
      <Seo
        title={ui.blog.metaTitle}
        description={ui.blog.metaDescription}
        path={path("/blog")}
      />

      <PageHero
        eyebrow={ui.blog.eyebrow}
        title={ui.blog.heading}
        lead={ui.blog.lead}
        crumbs={[{ label: ui.blog.eyebrow }]}
      />

      <section className="section blog">
        <div className="shell">
          {ui.blog.notice && <p className="blog__state blog__notice">{ui.blog.notice}</p>}

          {status === "loading" && <p className="blog__state">{ui.blog.loading}</p>}

          {status === "off" && (
            <div className="blog__state blog__state--setup">
              <p>{ui.blog.off}</p>
              <p className="blog__hint">{ui.blog.offHint}</p>
            </div>
          )}

          {status === "error" && (
            <p className="blog__state">
              {ui.blog.failed}
            </p>
          )}

          {status === "ready" && articles.length === 0 && (
            <p className="blog__state">{ui.blog.empty}</p>
          )}

          {articles.length > 0 && (
            <ol className="blog__list">
              {articles.map((post, i) => {
                // The CMS articles are in English, and the Romanian index marks them so.
                const postLang = lang === "en" || post.to ? undefined : "en";
                // width only: adding a height would make the CDN crop the artwork
                const src = imageUrl(post.thumbnail, { width: 800 });
                return (
                  <Reveal as="li" key={post._id} className="blog__item" delay={(i % 3) * 70}>
                    <Link
                      to={post.to ?? `/blog/${post.slug}`}
                      className="blog__card"
                      hrefLang={postLang}
                    >
                      {src && (
                        <div className="blog__thumb">
                          <img
                            src={src}
                            alt={imageAlt(post.thumbnail, post.title)}
                            loading={i < 3 ? "eager" : "lazy"}
                          />
                        </div>
                      )}
                      <div className="blog__meta">
                        {post.publishedAt && (
                          <time dateTime={post.publishedAt}>
                            {formatDate(post.publishedAt, lang)}
                          </time>
                        )}
                        {post.tags?.[0] && (
                          <span className="blog__tag" lang={postLang}>{post.tags[0]}</span>
                        )}
                      </div>
                      <h2 className="blog__title" lang={postLang}>{post.title}</h2>
                      {post.excerpt && (
                        <p className="blog__excerpt" lang={postLang}>{post.excerpt}</p>
                      )}
                      <span className="blog__go" aria-hidden="true">
                        <Arrow size={14} />
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
            </ol>
          )}
        </div>
      </section>

      <CtaBand
        title={ui.blog.closingTitle}
        copy={ui.blog.closingCopy}
        cta={{ label: ui.blog.closingCta, to: "/contact" }}
        tone="navy"
      />
    </>
  );
}
