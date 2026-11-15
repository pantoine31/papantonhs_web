import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import "./Contact.css";

export default function Contact() {
  const { t } = useLanguage();
  useDocumentTitle(t.contact.title);

  return (
    <div className="container container--narrow">
      <header className="page-header">
        <h1 className="page-title">{t.contact.title}</h1>
        <p className="page-lead">{t.contact.lead}</p>
      </header>

      <dl className="contact-list">
        <dt>Email</dt>
        <dd>
          {profile.emails.map((email) => (
            <a key={email} href={`mailto:${email}`}>
              {email}
            </a>
          ))}
        </dd>

        <dt>LinkedIn</dt>
        <dd>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            Antonis Papakonstantinou
          </a>
        </dd>

        <dt>GitHub</dt>
        <dd>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            @pantoine31
          </a>
        </dd>
      </dl>
    </div>
  );
}
