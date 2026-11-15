import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import type { PostsState } from "../hooks/usePosts";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { formatPostDate, readingMinutes, toParagraphs } from "../lib/posts";
import { useLanguage } from "../i18n/context";
import PostsStatus from "../components/PostsStatus";
import NotFound from "./NotFound";
import "./PostPage.css";

function ReadingProgress() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollHeight, clientHeight } = document.documentElement;
      const max = scrollHeight - clientHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return <div ref={barRef} className="reading-progress" aria-hidden="true" />;
}

export default function PostPage({ state }: { state: PostsState }) {
  const { id } = useParams<{ id: string }>();
  const { lang, t } = useLanguage();

  const posts = state.status === "success" ? state.posts : [];
  const index = posts.findIndex((p) => p.id === Number(id));
  const post = index >= 0 ? posts[index] : undefined;

  useDocumentTitle(post?.title);

  if (state.status !== "success") {
    return (
      <div className="container container--narrow section">
        <PostsStatus state={state} />
      </div>
    );
  }

  if (!post) return <NotFound message={t.posts.notFound} />;

  // Posts are sorted newest → oldest.
  const newer = posts[index - 1];
  const older = posts[index + 1];

  return (
    <>
      <ReadingProgress />
      <article className="article container container--narrow">
        <Link to="/" className="article__back">
          {t.posts.back}
        </Link>

        <header className="article__header">
          <h1 className="article__title" lang="el">{post.title}</h1>
          <div className="article__meta">
            <span>{post.author}</span>
            <span aria-hidden="true">·</span>
            <time>{formatPostDate(post.date, lang)}</time>
            <span aria-hidden="true">·</span>
            <span>{readingMinutes(post.text)} {t.posts.minRead}</span>
          </div>
          {post.description && <p className="article__lead" lang="el">{post.description}</p>}
        </header>

        <div className="article__body" lang="el">
          {toParagraphs(post.text).map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <footer className="article__footer">
          <p className="article__signoff">— {post.author}</p>

          <nav className="article__pager" aria-label={t.posts.more}>
            {older && (
              <p>
                <span className="muted">{t.posts.previous} </span>
                <Link to={`/post/${older.id}`}>{older.title}</Link>
              </p>
            )}
            {newer && (
              <p>
                <span className="muted">{t.posts.next} </span>
                <Link to={`/post/${newer.id}`}>{newer.title}</Link>
              </p>
            )}
            <p>
              <Link to="/">{t.posts.back}</Link>
            </p>
          </nav>
        </footer>
      </article>
    </>
  );
}
