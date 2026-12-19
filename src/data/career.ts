import type { Text } from "../i18n/context";

export type TimelineEntry = {
  title: Text;
  organization: Text;
  date: Text;
  description?: Text;
};

const same = (value: string): Text => ({ el: value, en: value });

export const experience: TimelineEntry[] = [
  {
    title: same("Technology Advisory Associate"),
    organization: same("PwC Greece · Cybersecurity & Data Protection"),
    date: { el: "Δεκ 2026 – Σήμερα", en: "Dec 2026 – Present" },
    description: {
      el: "Συμβουλευτικές υπηρεσίες τεχνολογίας με αντικείμενο την κυβερνοασφάλεια, την προστασία και τη διακυβέρνηση δεδομένων.\nΤεχνολογίες: Microsoft Azure, Microsoft Purview, PySpark.",
      en: "Technology advisory services focused on cybersecurity, data protection and data governance.\nTechnologies: Microsoft Azure, Microsoft Purview, PySpark.",
    },
  },
  {
    title: same("Junior Software Engineer"),
    organization: same("Netcompany"),
    date: { el: "Σεπ 2025 – Δεκ 2026", en: "Sep 2025 – Dec 2026" },
    description: {
      el: "Ανάπτυξη responsive και modular frontend components με React και TypeScript. Συνεργασία με ομάδες μέσω Git workflows και διατήρηση συνέπειας μέσω design systems.\nProjects: Lithuanian and Greek TaxPayer System.",
      en: "Developing responsive and modular frontend components with React and TypeScript. Collaborating with teams using Git workflows and maintaining consistency through design systems.\nProjects: Lithuanian and Greek TaxPayer System.",
    },
  },
  {
    title: { el: "Στρατιωτική θητεία", en: "Military Service" },
    organization: { el: "Ελληνικός Στρατός", en: "Hellenic Army" },
    date: { el: "Σεπ 2024 – Αυγ 2025", en: "Sep 2024 – Aug 2025" },
    description: {
      el: "Εκπλήρωση των στρατιωτικών μου υποχρεώσεων στον Ελληνικό Στρατό.",
      en: "Completed mandatory military service in the Hellenic Army.",
    },
  },
  {
    title: { el: "Junior Web Developer (Πρακτική άσκηση)", en: "Junior Web Developer (Internship)" },
    organization: same("Avneto Marketers"),
    date: { el: "Νοε 2024 – Φεβ 2025", en: "Nov 2024 – Feb 2025" },
    description: {
      el: "Απέκτησα πρακτική εμπειρία στο web development κατά τη διάρκεια της πρακτικής μου, δουλεύοντας με React, Angular, PHP, MySQL και GitHub.",
      en: "Gained hands-on experience in web development, working with React, Angular, PHP, MySQL, and GitHub during my internship.",
    },
  },
  {
    title: same("Junior IT Engineer"),
    organization: same("Digi Solutions"),
    date: { el: "Ιουλ 2024 – Νοε 2024", en: "Jul 2024 – Nov 2024" },
    description: {
      el: "Συντήρηση και αντιμετώπιση προβλημάτων σε IT υποδομές, όπως servers, switches και firewalls, διασφαλίζοντας σταθερή απόδοση του δικτύου και ελάχιστο downtime.",
      en: "Maintained and troubleshot IT infrastructure, including servers, switches, and firewalls, ensuring stable network performance and minimal downtime.",
    },
  },
  {
    title: same("Contact Center Agent – Chat Support"),
    organization: same("WIND/NOVA (ICAP)"),
    date: { el: "Φεβ 2022 – Ιουλ 2024", en: "Feb 2022 – Jul 2024" },
    description: {
      el: "Εξυπηρέτηση πελατών μέσω τηλεφώνου και chat, με 50+ αιτήματα την ημέρα, και συμμετοχή σε μεγάλα έργα τηλεπικοινωνιών (Wind Hellas, Nova). Ανέπτυξα δυνατές δεξιότητες επικοινωνίας και επίλυσης προβλημάτων.",
      en: "Provided customer support via phone and chat, handling 50+ daily requests and collaborating on major telecom projects (Wind Hellas, Nova), while developing strong communication and problem-solving skills.",
    },
  },
];

export const education: TimelineEntry[] = [
  {
    title: { el: "Μεταπτυχιακό (Master's Degree)", en: "Master's Degree (MSc)" },
    organization: {
      el: "Πανεπιστήμιο Πειραιώς · Τμήμα Ψηφιακών Συστημάτων",
      en: "University of Piraeus · Department of Digital Systems",
    },
    date: { el: "Σεπ 2025 – Σήμερα", en: "Sep 2025 – Present" },
    description: {
      el: "Π.Μ.Σ. “Πληροφοριακά Συστήματα και Υπηρεσίες” με κατεύθυνση Big Data and AI.\nΔιπλωματική εργασία: «Ανάπτυξη Ευφυούς Πλατφόρμας Ανάλυσης Κώδικα για Κανονιστική Συμμόρφωση (GDPR, AI Act, DPIA)».\nΤο CodeComplyApp αναλύει τον κώδικα μιας εφαρμογής και ελέγχει τη συμμόρφωσή της με τον GDPR και τον AI Act, συνδυάζοντας στατική ανάλυση, δικούς μας κανόνες και γλωσσικά μοντέλα με αναζήτηση στα κείμενα των νόμων (RAG). Για κάθε εύρημα δείχνει το σχετικό άρθρο και προτείνει διόρθωση, ενώ παράγει και προσχέδιο εκτίμησης αντικτύπου (DPIA). Όπου κάτι δεν μπορεί να επαληθευτεί από τον κώδικα, το δηλώνει.",
      en: "MSc programme “Information Systems and Services”, specialization in Big Data and AI.\nMaster Thesis: “Development of an Intelligent Code Analysis Platform for Regulatory Compliance (GDPR, AI Act, DPIA)”.\nCodeComplyApp analyses an application's source code and checks its compliance with the GDPR and the AI Act, combining static analysis, custom rules and language models with retrieval over the legal texts (RAG). For each finding it cites the relevant article and suggests a fix, and it also generates a draft Data Protection Impact Assessment (DPIA). Where something cannot be verified from the code, it says so.",
    },
  },
  {
    title: { el: "Πτυχίο (Bachelor's Degree)", en: "Bachelor's Degree in Computer Science" },
    organization: {
      el: "Πανεπιστήμιο Πειραιώς · Τμήμα Ψηφιακών Συστημάτων",
      en: "University of Piraeus",
    },
    date: { el: "Σεπ 2020 – Σεπ 2024", en: "Sep 2020 – Sep 2024" },
    description: {
      el: "Βαθμός πτυχίου: 7.49/10. Μαθήματα: Ανάπτυξη Web, Βάσεις Δεδομένων, Τεχνολογία Λογισμικού, Δομές Δεδομένων, Αλγόριθμοι και Κυβερνοασφάλεια. Πτυχιακή εργασία: «Smart Cities: Privacy and Security».",
      en: "Bachelor’s Degree in Computer Science (Grade: 7.49/10). Coursework included Web Development, Databases, Software Engineering, Data Structures, Algorithms, and Cybersecurity. Bachelor Thesis: 'Smart Cities: Privacy and Security'.",
    },
  },
];
