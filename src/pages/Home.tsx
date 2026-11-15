import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import type { PostsState } from "../hooks/usePosts";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import { formatPostDate, readingMinutes, sortByDate } from "../lib/posts";
import PostsStatus from "../components/PostsStatus";
import "./Home.css";

type Order = "newest" | "oldest";

export default function Home({ state }: { state: PostsState }) {
  useDocumentTitle();
  const { lang, t } = useLanguage();
  const [order, setOrder] = useState<Order>("newest");

  const posts = useMemo(
    () => (state.status === "success" ? sortByDate(state.posts, order) : []),
    [state, order],
  );

  return (
    <div className="container container--narrow">
      <section className="intro">
        <div>
          <h1 className="intro__title">{t.home.hello}</h1>
          <p className="intro__text">{t.home.intro}</p>
          <p className="intro__text muted">{t.home.work}</p>
        </div>
      </section>

      <section id="articles" className="articles">
        <div className="articles__head">
          <h2 className="section-title">{t.home.articles}</h2>
          <div className="sort" role="group" aria-label={t.home.sortLabel}>
            <button
              type="button"
              aria-pressed={order === "newest"}
              onClick={() => setOrder("newest")}
            >
              {t.home.newest}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              aria-pressed={order === "oldest"}
              onClick={() => setOrder("oldest")}
            >
              {t.home.oldest}
            </button>
          </div>
        </div>

        {t.home.greekNote && <p className="articles__note">{t.home.greekNote}</p>}

        {state.status !== "success" ? (
          <PostsStatus state={state} />
        ) : (
          <ul className="post-list">
            {posts.map((post) => (
              <li key={post.id}>
                <Link to={`/post/${post.id}`} className="post-item">
                  <span className="post-item__meta">
                    {formatPostDate(post.date, lang)} · {readingMinutes(post.text)}′
                  </span>
                  <span className="post-item__title" lang="el">
                    {post.title}
                  </span>
                  {post.description && (
                    <span className="post-item__excerpt" lang="el">
                      {post.description}
                    </span>
                  )}
                  <span className="post-item__more">{t.home.read}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
