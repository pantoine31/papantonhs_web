import { useEffect, useState } from "react";
import { sortByDate, type BlogPost } from "../lib/posts";

export type PostsState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; posts: BlogPost[] };

export function usePosts(): PostsState {
  const [state, setState] = useState<PostsState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/data/posts.json");
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const raw = (await response.json()) as BlogPost[];
        const posts = raw.map(({ id, author, title, date, description, text }) => ({
          id,
          author,
          title,
          date,
          description,
          text,
        }));
        if (!cancelled) setState({ status: "success", posts: sortByDate(posts, "newest") });
      } catch (error) {
        if (!cancelled) {
          setState({
            status: "error",
            message: error instanceof Error ? error.message : "Unknown error",
          });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
