import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { aboutText } from "../data/about";
import { profile } from "../data/profile";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useLanguage } from "../i18n/context";
import "./About.css";

export default function About() {
  const { lang, t } = useLanguage();
  useDocumentTitle(t.about.title);
  const { paragraphs, closing } = aboutText[lang];

  return (
    <div className="container container--narrow">
      <header className="page-header about__header">
        <img className="about__avatar" src={logo} alt={profile.name} width={96} height={96} />
        <h1 className="page-title">{t.about.title}</h1>
      </header>

      <div className="about__story">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}

        <p className="about__closing">{closing}</p>

        <p className="about__links">
          <Link to="/">{t.about.myArticles}</Link> · <Link to="/career">{t.nav.career}</Link> ·{" "}
          <Link to="/contact">{t.nav.contact}</Link>
        </p>
      </div>
    </div>
  );
}
