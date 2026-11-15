export type BlogPost = {
  id: number;
  author: string;
  title: string;
  date: string;
  description?: string;
  text: string;
};

const MONTHS = [
  "ιανουαριου",
  "φεβρουαριου",
  "μαρτιου",
  "απριλιου",
  "μαιου",
  "ιουνιου",
  "ιουλιου",
  "αυγουστου",
  "σεπτεμβριου",
  "οκτωβριου",
  "νοεμβριου",
  "δεκεμβριου",
];

/** Strips accents/diaeresis so "Μαΐου", "Μαϊου" and "ΜΑΙΟΥ" all match. */
function normalize(value: string) {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

/** Parses dates like "21 Δεκεμβρίου 2025". Unknown formats sort last. */
export function parseGreekDate(value: string): Date {
  const [day, month, year] = value.trim().split(/\s+/);
  const monthIndex = MONTHS.indexOf(normalize(month ?? ""));
  if (monthIndex === -1) return new Date(0);
  return new Date(Number(year), monthIndex, Number(day));
}

export function readingMinutes(text: string): number {
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

/** Blank lines separate paragraphs; single line breaks are kept inside them. */
export function toParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export function sortByDate(posts: BlogPost[], order: "newest" | "oldest") {
  const sign = order === "newest" ? -1 : 1;
  return [...posts].sort(
    (a, b) => sign * (parseGreekDate(a.date).getTime() - parseGreekDate(b.date).getTime()),
  );
}

/** Greek dates are shown as written; in English they are re-formatted ("21 December 2025"). */
export function formatPostDate(value: string, lang: "el" | "en"): string {
  if (lang === "el") return value;
  const date = parseGreekDate(value);
  if (date.getTime() === 0) return value;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
