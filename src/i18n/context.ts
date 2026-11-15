import { createContext, useContext } from "react";
import { strings, type Strings } from "./strings";

export type Lang = "el" | "en";

/** A piece of text that exists in both languages. */
export type Text = Record<Lang, string>;

export type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Strings;
};

export const LanguageContext = createContext<LanguageContextValue>({
  lang: "el",
  setLang: () => {},
  t: strings.el,
});

export function useLanguage() {
  return useContext(LanguageContext);
}
