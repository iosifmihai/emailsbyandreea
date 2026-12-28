import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { Arrow } from "./Arrow";
import { QUERIES, useSanity } from "../../lib/sanity";
import { useI18n } from "../../lib/i18n";
import "../../pages/ServiceDetail.css"; // the .svc__rel* cards

/**
 * The latest articles, as links. Renders nothing until there is one to show.
 * `exclude` is the slug of the article being read; that page has its own link
 * to the full list, so the one here is left out.
 */
export default function JournalLinks({ title, exclude }) {
  const { copy, path } = useI18n();
  const { data } = useSanity(QUERIES.postList);
  const posts = (data ?? []).filter((p) => p.slug && p.slug !== exclude).slice(0, 3);

  if (!posts.length) return null;

  return (
    <section className="section--tight" aria-labelledby="journal-h">
      <div className="shell">
        <Reveal>
          <h2 id="journal-h" className="label label--tight svc__relh">
            <span>{title}</span>
          </h2>
        </Reveal>
        <ul className="svc__relgrid">
          {posts.map((p, i) => (
            <Reveal as="li" key={p._id} delay={i * 70}>
              <Link to={`/blog/${p.slug}`} className="svc__relcard">
                <h3>{p.title}</h3>
                <span className="svc__relgo" aria-hidden="true">
                  <Arrow size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
        {!exclude && (
          <div className="svc__relall">
            <Link to={path("/blog")} className="arrow-link">
              <span>{copy.ui.blog.allArticles}</span>
              <Arrow />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
