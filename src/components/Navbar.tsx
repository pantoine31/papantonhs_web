import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import { profile } from "../data/profile";
import { useLanguage } from "../i18n/context";
import LanguageSwitch from "./LanguageSwitch";
import "./Navbar.css";

export default function Navbar() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const links = [
    { to: "/", label: t.nav.articles, end: true },
    { to: "/about", label: t.nav.about },
    { to: "/career", label: t.nav.career },
    { to: "/references", label: t.nav.references },
    { to: "/contact", label: t.nav.contact },
  ];

  // Close the mobile menu whenever the route changes.
  useEffect(() => setIsOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className={`navbar ${scrolled || isOpen ? "navbar--solid" : ""}`}>
      <nav className="navbar__inner container" aria-label="Main">
        <Link to="/" className="navbar__brand">
          <span className="navbar__avatar">
            <img src={logo} alt="" width={36} height={36} />
          </span>
          <span>{profile.brand}</span>
        </Link>

        <div className="navbar__actions">
          <ul id="nav-menu" className={`navbar__menu ${isOpen ? "is-open" : ""}`}>
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => {
                    const onPost = link.to === "/" && pathname.startsWith("/post/");
                    return `navbar__link ${isActive || onPost ? "is-active" : ""}`;
                  }}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <LanguageSwitch />

          <button
            type="button"
            className={`navbar__toggle ${isOpen ? "is-open" : ""}`}
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={isOpen}
            aria-controls="nav-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
