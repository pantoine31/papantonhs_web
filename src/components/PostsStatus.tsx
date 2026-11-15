import type { PostsState } from "../hooks/usePosts";
import { useLanguage } from "../i18n/context";

type Props = { state: Exclude<PostsState, { status: "success" }> };

export default function PostsStatus({ state }: Props) {
  const { t } = useLanguage();

  if (state.status === "error") {
    return (
      <div className="state state--error" role="alert">
        <h2>{t.posts.errorTitle}</h2>
        <p>
          {t.posts.errorText} ({state.message})
        </p>
      </div>
    );
  }

  return (
    <p className="state" aria-busy="true">
      {t.posts.loading}
    </p>
  );
}
