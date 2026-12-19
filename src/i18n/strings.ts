const el = {
  nav: {
    articles: "Άρθρα",
    about: "Σχετικά",
    career: "Πορεία",
    references: "Συστάσεις",
    contact: "Επικοινωνία",
    openMenu: "Άνοιγμα μενού",
    closeMenu: "Κλείσιμο μενού",
    language: "Γλώσσα",
    skip: "Μετάβαση στο περιεχόμενο",
  },
  home: {
    hello: "Γεια, είμαι ο Αντώνης.",
    intro: "Αυτή η σελίδα είναι το μέρος όπου αποθηκεύω τα άρθρα μου, τις σκέψεις μου. Γράφω συχνά για προσωπική ευχαρίστηση.",
    work: "Δουλεύω ως Technology Advisory Associate στην PwC Greece, στον τομέα Cybersecurity & Data Protection.",
    articles: "Τα άρθρα μου",
    sortLabel: "Ταξινόμηση",
    newest: "νεότερα",
    oldest: "παλαιότερα",
    read: "Διάβασε →",
    greekNote: "",
  },
  posts: {
    loading: "Φόρτωση άρθρων…",
    errorTitle: "Τα άρθρα δεν φόρτωσαν",
    errorText: "Δοκίμασε να ανανεώσεις τη σελίδα.",
    back: "← Όλα τα άρθρα",
    minRead: "λεπτά ανάγνωση",
    previous: "Προηγούμενο:",
    next: "Επόμενο:",
    more: "Περισσότερα άρθρα",
    notFound: "Το άρθρο που ψάχνεις δεν υπάρχει.",
  },
  about: {
    title: "Σχετικά με μένα",
    myArticles: "Τα άρθρα μου",
  },
  career: {
    title: "Η πορεία μου",
    lead: "Παρακάτω θα βρεις την πορεία μου.",
    experience: "Επαγγελματική εμπειρία",
    education: "Σπουδές",
  },
  references: {
    title: "Συστάσεις",
    lead: "Συστατικές επιστολές από καθηγητές και εργοδότες, η πτυχιακή μου εργασία και το βιογραφικό μου.",
    letters: "Συστατικές επιστολές",
    thesis: "Πτυχιακή εργασία",
    resume: "Βιογραφικό",
  },
  contact: {
    title: "Επικοινωνία",
    lead: "Θέλεις να επικοινωνήσεις μαζί μου; Μπορείς να με βρεις σε οποιονδήποτε από τους παρακάτω τρόπους. Απαντώ σε όλα τα μηνύματα και θα χαρώ πολύ να τα πούμε!",
  },
  notFound: {
    message: "Η σελίδα που ψάχνεις δεν υπάρχει.",
    back: "← Πίσω στην αρχική",
  },
};

export type Strings = typeof el;

const en: Strings = {
  nav: {
    articles: "Articles",
    about: "About",
    career: "Career",
    references: "References",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
    skip: "Skip to content",
  },
  home: {
    hello: "Hi, I'm Antonis.",
    intro: "This page is where I keep my articles, my thoughts. I often write just for the pleasure of it.",
    work: "I work as a Technology Advisory Associate at PwC Greece, in Cybersecurity & Data Protection.",
    articles: "My articles",
    sortLabel: "Sort",
    newest: "newest",
    oldest: "oldest",
    read: "Read →",
    greekNote: "My articles are written in Greek.",
  },
  posts: {
    loading: "Loading articles…",
    errorTitle: "The articles could not be loaded",
    errorText: "Try refreshing the page.",
    back: "← All articles",
    minRead: "min read",
    previous: "Previous:",
    next: "Next:",
    more: "More articles",
    notFound: "The article you are looking for does not exist.",
  },
  about: {
    title: "About Me",
    myArticles: "My articles",
  },
  career: {
    title: "Career Journey",
    lead: "Below you will find my career journey.",
    experience: "Experience",
    education: "Education",
  },
  references: {
    title: "References",
    lead: "Letters of recommendation from professors and employers, my bachelor thesis and my resume.",
    letters: "Letters of recommendation",
    thesis: "Bachelor Thesis",
    resume: "Resume",
  },
  contact: {
    title: "Contact Me",
    lead: "Looking to get in touch? Use any of the contact methods below to reach me. I respond to all messages and look forward to hearing from you!",
  },
  notFound: {
    message: "The page you are looking for does not exist.",
    back: "← Back to home",
  },
};

export const strings = { el, en };
