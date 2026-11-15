import { education, experience, type TimelineEntry } from "../data/career";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import "./Career.css";

function Entries({ entries }: { entries: TimelineEntry[] }) {
  const { lang } = useLanguage();

  return (
    <ul className="cv-list">
      {entries.map((entry) => (
        <li key={entry.title.en + entry.date.en} className="cv-item">
          <p className="cv-item__date">{entry.date[lang]}</p>
          <div>
            <h3 className="cv-item__role">{entry.title[lang]}</h3>
            <p className="cv-item__org">{entry.organization[lang]}</p>
            {entry.description && <p className="cv-item__desc">{entry.description[lang]}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Career() {
  const { t } = useLanguage();
  useDocumentTitle(t.career.title);

  return (
    <div className="container container--narrow">
      <header className="page-header">
        <h1 className="page-title">{t.career.title}</h1>
        <p className="page-lead">{t.career.lead}</p>
      </header>

      <section className="cv-section">
        <h2 className="section-title">{t.career.experience}</h2>
        <Entries entries={experience} />
      </section>

      <section className="cv-section">
        <h2 className="section-title">{t.career.education}</h2>
        <Entries entries={education} />
      </section>
    </div>
  );
}
