import { useEffect } from "react";
import { profile } from "../data/profile";

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${profile.brand}` : `${profile.brand} · ${profile.name}`;
  }, [title]);
}
