import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LanguageContext, type Lang } from "./context";
import { strings } from "./strings";

const STORAGE_KEY = "lang";

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "el" || saved === "en") return saved;
  } catch {
    // storage unavailable (private mode etc.) — fall through
  }
  const browser = typeof navigator !== "undefined" ? navigator.language : "el";
  return browser.toLowerCase().startsWith("el") ? "el" : "en";
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      t: strings[lang],
      setLang: (next: Lang) => {
        setLangState(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // ignore
        }
      },
    }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
