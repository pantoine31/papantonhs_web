import { useLanguage, type Lang } from "../i18n/context";
import "./LanguageSwitch.css";

function GreekFlag() {
  return (
    <svg viewBox="0 0 27 18" aria-hidden="true">
      <rect width="27" height="18" fill="#0D5EAF" />
      <path d="M0 3h27M0 7h27M0 11h27M0 15h27" stroke="#fff" strokeWidth="2" />
      <rect width="10" height="10" fill="#0D5EAF" />
      <path d="M5 0v10M0 5h10" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function UkFlag() {
  return (
    <svg viewBox="0 0 60 30" aria-hidden="true">
      <clipPath id="uk-flag-clip">
        <path d="M30 15h30v15zv15H0zH0V0zV0h30z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0l60 30M60 0L0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0l60 30M60 0L0 30" clipPath="url(#uk-flag-clip)" stroke="#C8102E" strokeWidth="4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

const options: { lang: Lang; label: string; Flag: () => React.JSX.Element }[] = [
  { lang: "el", label: "Ελληνικά", Flag: GreekFlag },
  { lang: "en", label: "English", Flag: UkFlag },
];

export default function LanguageSwitch() {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={t.nav.language}>
      {options.map(({ lang: value, label, Flag }) => (
        <button
          key={value}
          type="button"
          className="lang-switch__btn"
          aria-pressed={lang === value}
          aria-label={label}
          title={label}
          onClick={() => setLang(value)}
        >
          <Flag />
        </button>
      ))}
    </div>
  );
}
