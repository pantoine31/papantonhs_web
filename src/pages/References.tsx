import { recommendations, thesis, type ReferenceDoc } from "../data/references";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import "./References.css";

function DocList({ docs }: { docs: ReferenceDoc[] }) {
  const { lang } = useLanguage();

  return (
    <ul className="doc-list">
      {docs.map((doc) => (
        <li key={doc.href}>
          <a href={doc.href} target="_blank" rel="noopener noreferrer">
            {doc.title[lang]}
          </a>
          <span className="doc-list__sub">{doc.subtitle[lang]}</span>
          <span className="doc-list__pdf">PDF</span>
        </li>
      ))}
    </ul>
  );
}

const resume: ReferenceDoc = {
  title: { el: "Resume", en: "Resume" },
  subtitle: { el: "Αντώνης Παπακωνσταντίνου", en: profile.name },
  href: profile.cv,
};

export default function References() {
  const { t } = useLanguage();
  useDocumentTitle(t.references.title);

  return (
    <div className="container container--narrow">
      <header className="page-header">
        <h1 className="page-title">{t.references.title}</h1>
        <p className="page-lead">{t.references.lead}</p>
      </header>

      <section className="doc-section">
        <h2 className="section-title">{t.references.letters}</h2>
        <DocList docs={recommendations} />
      </section>

      <section className="doc-section">
        <h2 className="section-title">{t.references.thesis}</h2>
        <DocList docs={[thesis]} />
      </section>

      <section className="doc-section">
        <h2 className="section-title">{t.references.resume}</h2>
        <DocList docs={[resume]} />
      </section>
    </div>
  );
}
