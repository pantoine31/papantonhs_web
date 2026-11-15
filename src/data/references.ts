import type { Text } from "../i18n/context";

export type ReferenceDoc = {
  title: Text;
  subtitle: Text;
  href: string;
};

const same = (value: string): Text => ({ el: value, en: value });

export const recommendations: ReferenceDoc[] = [
  {
    title: { el: "Καθ. Μιχαήλ Φιλιππάκης", en: "Prof. Michael Filippakis" },
    subtitle: {
      el: "Διευθυντής του μεταπτυχιακού μου προγράμματος",
      en: "Director of my MSc programme",
    },
    href: "/pdfs/systatiki_epistoli_filippakis.pdf",
  },
  {
    title: { el: "Καθ. Στέφανος Γκρίτζαλης", en: "Prof. Stefanos Gkritzalis" },
    subtitle: { el: "Καθηγητής Πανεπιστημίου", en: "University professor" },
    href: "/pdfs/SYSTATIKH_KEPYES_PAPAKONSTANTINOU.pdf",
  },
  {
    title: { el: "Καθ. Ανδρέας Μενύχτας", en: "Prof. Andreas Menychtas" },
    subtitle: { el: "Καθηγητής Πανεπιστημίου", en: "University professor" },
    href: "/pdfs/Systatiki-Papakonstantinou.pdf",
  },
  {
    title: same("Digi Solutions"),
    subtitle: same("Junior IT Engineer · 2024"),
    href: "/pdfs/systatiki_epistoli_digiSolutions.pdf",
  },
  {
    title: same("ICAP (WIND/NOVA)"),
    subtitle: same("Contact Center Agent · 2022 – 2024"),
    href: "/pdfs/systatiki_epistoli_icap.pdf",
  },
];

export const thesis: ReferenceDoc = {
  title: same("Smart Cities: Privacy and Security"),
  subtitle: {
    el: "Πτυχιακή εργασία · Πανεπιστήμιο Πειραιώς",
    en: "BSc Thesis · University of Piraeus",
  },
  href: "/pdfs/Thesis_papakonstantinou.pdf",
};
