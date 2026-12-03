import { Locale } from "./config";

const fr = {
  description: "Les rats ne font pas des chats",
  ogLocale: "fr_FR",
  about:
    "Ratiscrum, c'est notre équipe pour la Nuit de l'info : un concours français où l'on a une nuit pour créer un projet web sur un sujet imposé.",
  inProgress: "En cours",
  seeProject: "Voir notre projet",
  eventSite: "Site de l'évènement",
  results: "Résultats",
  ranks: ["Première place", "Deuxième place", "Troisième place"],
  ourProject: "Notre projet",
  technologies: "Technologies utilisées",
  team: "L'équipe",
  gallery: "Album photo",
  awards: (count: number) => `${count} prix`,
  notFound: "Le petit rat vert n'a pas trouvé la page que vous cherchiez ...",
  backHome: "Retour à l'accueil",
  language: "Langue",
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  description: "Rats don't give birth to cats",
  ogLocale: "en_GB",
  about:
    "Ratiscrum is our team for the Nuit de l'info, a French contest: one night to build a web project on a given subject.",
  inProgress: "Work in progress",
  seeProject: "See our project",
  eventSite: "Event website",
  results: "Results",
  ranks: ["First place", "Second place", "Third place"],
  ourProject: "Our project",
  technologies: "Technologies used",
  team: "The team",
  gallery: "Photo album",
  awards: (count) => `${count} ${count === 1 ? "award" : "awards"}`,
  notFound:
    "The little green rat could not find the page you were looking for...",
  backHome: "Back to home",
  language: "Language",
};

const de: Dictionary = {
  description: "Ratten bekommen keine Katzen",
  ogLocale: "de_DE",
  about:
    "Ratiscrum ist unser Team für die Nuit de l'info, einen französischen Wettbewerb: eine Nacht, um ein Webprojekt zu einem vorgegebenen Thema zu bauen.",
  inProgress: "In Arbeit",
  seeProject: "Unser Projekt ansehen",
  eventSite: "Website der Veranstaltung",
  results: "Ergebnisse",
  ranks: ["Erster Platz", "Zweiter Platz", "Dritter Platz"],
  ourProject: "Unser Projekt",
  technologies: "Verwendete Technologien",
  team: "Das Team",
  gallery: "Fotoalbum",
  awards: (count) => `${count} ${count === 1 ? "Preis" : "Preise"}`,
  notFound: "Die kleine grüne Ratte hat die gesuchte Seite nicht gefunden ...",
  backHome: "Zurück zur Startseite",
  language: "Sprache",
};

const it: Dictionary = {
  description: "I topi non fanno i gatti",
  ogLocale: "it_IT",
  about:
    "Ratiscrum è la nostra squadra per la Nuit de l'info, un concorso francese: una notte per creare un progetto web su un tema assegnato.",
  inProgress: "In corso",
  seeProject: "Guarda il nostro progetto",
  eventSite: "Sito dell'evento",
  results: "Risultati",
  ranks: ["Primo posto", "Secondo posto", "Terzo posto"],
  ourProject: "Il nostro progetto",
  technologies: "Tecnologie utilizzate",
  team: "La squadra",
  gallery: "Album fotografico",
  awards: (count) => `${count} ${count === 1 ? "premio" : "premi"}`,
  notFound: "Il topolino verde non ha trovato la pagina che cercavi...",
  backHome: "Torna alla home",
  language: "Lingua",
};

const dictionaries: Record<Locale, Dictionary> = { fr, en, de, it };

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];
