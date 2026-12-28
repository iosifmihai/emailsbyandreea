import { useParams } from "react-router-dom";
import NotFound from "./NotFound";
import { ArticleView } from "./BlogPost";
import { roArticlePath, roArticles } from "../data/roArticles";
import { switchPath } from "../data/routeMap";
import { useI18n } from "../lib/i18n";
import { breadcrumbSchema } from "../lib/seo";

/** One block of an article's body; roArticles.js lists the kinds. */
function Block({ h2, h3, p, ul }) {
  if (h2) return <h2>{h2}</h2>;
  if (h3) return <h3>{h3}</h3>;
  if (ul) {
    return (
      <ul>
        {ul.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{p}</p>;
}

/** A journal article written in Romanian, laid out like the English ones. */
export default function RoArticle() {
  const { slug } = useParams();
  const { copy, path } = useI18n();
  const { services, ui } = copy;
  const article = roArticles.find((a) => a.slug === slug);

  if (!article) return <NotFound />;

  const here = roArticlePath(article);

  return (
    <ArticleView
      post={{ ...article, publishedAt: article.date }}
      here={here}
      body={article.body.map((block, i) => (
        <Block key={i} {...block} />
      ))}
      services={article.related.map((r) => services.find((s) => s.slug === r)).filter(Boolean)}
      breadcrumb={breadcrumbSchema([
        { label: ui.global.home, to: path("/") },
        { label: ui.blog.eyebrow, to: path("/blog") },
        { label: article.title },
      ])}
      // The other articles are in English, so this one's own pair is left out.
      journal={{
        title: ui.blog.fromJournal,
        exclude: switchPath(here, "en").replace("/blog/", ""),
      }}
      closing={{
        title: ui.blog.closingTitle,
        copy: ui.blog.closingCopy,
        cta: { label: ui.blog.closingCta, to: "/contact" },
      }}
    />
  );
}
