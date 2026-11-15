import { profile } from "../data/profile";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <nav className="footer__links" aria-label="Footer">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.cv} target="_blank" rel="noopener noreferrer">
            Resume
          </a>
          <a href={`mailto:${profile.emails[0]}`}>E-mail</a>
        </nav>
      </div>
    </footer>
  );
}
