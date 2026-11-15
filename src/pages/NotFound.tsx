import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";

export default function NotFound({ message }: { message?: string }) {
  const { t } = useLanguage();
  useDocumentTitle("404");

  return (
    <section className="container container--narrow page-header">
      <h1 className="page-title">404</h1>
      <p className="page-lead">{message ?? t.notFound.message}</p>
      <p style={{ marginTop: "1.5rem" }}>
        <Link to="/">{t.notFound.back}</Link>
      </p>
    </section>
  );
}
