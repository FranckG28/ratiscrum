import { Locale } from "./config";

const fr = {
  description: "Les rats ne font pas des chats",
  ogLocale: "fr_FR",
  about:
    "Ratiscrum est une équipe qui participe à la Nuit de l'info : un concours français qui laisse une nuit pour créer un projet web sur un sujet imposé.",
  inProgress: "En cours",
  seeProject: "Voir le projet",
  eventSite: "Site de l'évènement",
  results: "Résultats",
  ranks: ["Première place", "Deuxième place", "Troisième place"],
  ourProject: "Le projet",
  technologies: "Technologies utilisées",
  team: "L'équipe",
  gallery: "Album photo",
  photoViewer: {
    close: "Fermer",
    previous: "Photo précédente",
    next: "Photo suivante",
    photo: "Photo",
  },
  video: "Vidéo du projet",
  awards: (count: number) => `${count} prix`,
  notFound: "Le petit rat vert n'a pas trouvé la page que vous cherchiez ...",
  backHome: "Retour à l'accueil",
  language: "Langue",
  home: "Accueil",
  menu: "Menu",
  tagline: ["L'équipe qui ", "gagne", "."],
  rankSuffixes: ["re", "e", "e"],
  timeline: "La chronologie",
  atNationalSubject: "au sujet national",
  teamsAtStart: (count: number) => `${count} équipes au départ`,
  companyChallenges: "Défis d'entreprise",
  inCompanyChallenge: "à un défi d'entreprise",
  rules:
    "Chaque année, un sujet national est donné à toutes les équipes, et des entreprises proposent en plus des défis auxquels on s'inscrit.",
  tryIt: "Essayer",
  edition: (year: string) => `L'édition ${year}`,
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  description: "Rats don't give birth to cats",
  ogLocale: "en_GB",
  about:
    "Ratiscrum is a team competing in the Nuit de l'info, a French contest: one night to build a web project on a given subject.",
  inProgress: "Work in progress",
  seeProject: "See the project",
  eventSite: "Event website",
  results: "Results",
  ranks: ["First place", "Second place", "Third place"],
  ourProject: "The project",
  technologies: "Technologies used",
  team: "The team",
  gallery: "Photo album",
  photoViewer: {
    close: "Close",
    previous: "Previous photo",
    next: "Next photo",
    photo: "Photo",
  },
  video: "Project video",
  awards: (count) => `${count} ${count === 1 ? "award" : "awards"}`,
  notFound:
    "The little green rat could not find the page you were looking for...",
  backHome: "Back to home",
  language: "Language",
  home: "Home",
  menu: "Menu",
  tagline: ["The team that ", "wins", "."],
  rankSuffixes: ["st", "nd", "rd"],
  timeline: "Timeline",
  atNationalSubject: "in the national subject",
  teamsAtStart: (count) => `${count} teams at the start`,
  companyChallenges: "Company challenges",
  inCompanyChallenge: "in a company challenge",
  rules:
    "Each year, every team gets one national subject, and companies also set challenges that teams sign up for.",
  tryIt: "Try it",
  edition: (year) => `The ${year} edition`,
};

const de: Dictionary = {
  description: "Ratten bekommen keine Katzen",
  ogLocale: "de_DE",
  about:
    "Ratiscrum ist ein Team, das an der Nuit de l'info teilnimmt, einem französischen Wettbewerb: eine Nacht, um ein Webprojekt zu einem vorgegebenen Thema zu bauen.",
  inProgress: "In Arbeit",
  seeProject: "Projekt ansehen",
  eventSite: "Website der Veranstaltung",
  results: "Ergebnisse",
  ranks: ["Erster Platz", "Zweiter Platz", "Dritter Platz"],
  ourProject: "Das Projekt",
  technologies: "Verwendete Technologien",
  team: "Das Team",
  gallery: "Fotoalbum",
  photoViewer: {
    close: "Schließen",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    photo: "Foto",
  },
  video: "Projektvideo",
  awards: (count) => `${count} ${count === 1 ? "Preis" : "Preise"}`,
  notFound: "Die kleine grüne Ratte hat die gesuchte Seite nicht gefunden ...",
  backHome: "Zurück zur Startseite",
  language: "Sprache",
  home: "Startseite",
  menu: "Menü",
  tagline: ["Das Team, das ", "gewinnt", "."],
  rankSuffixes: [".", ".", "."],
  timeline: "Chronik",
  atNationalSubject: "beim nationalen Thema",
  teamsAtStart: (count) => `${count} Teams am Start`,
  companyChallenges: "Firmen-Challenges",
  inCompanyChallenge: "bei einer Firmen-Challenge",
  rules:
    "Jedes Jahr bekommen alle Teams ein nationales Thema, dazu kommen Challenges von Unternehmen, für die man sich anmeldet.",
  tryIt: "Ausprobieren",
  edition: (year) => `Ausgabe ${year}`,
};

const it: Dictionary = {
  description: "I topi non fanno i gatti",
  ogLocale: "it_IT",
  about:
    "Ratiscrum è una squadra che partecipa alla Nuit de l'info, un concorso francese: una notte per creare un progetto web su un tema assegnato.",
  inProgress: "In corso",
  seeProject: "Guarda il progetto",
  eventSite: "Sito dell'evento",
  results: "Risultati",
  ranks: ["Primo posto", "Secondo posto", "Terzo posto"],
  ourProject: "Il progetto",
  technologies: "Tecnologie utilizzate",
  team: "La squadra",
  gallery: "Album fotografico",
  photoViewer: {
    close: "Chiudi",
    previous: "Foto precedente",
    next: "Foto successiva",
    photo: "Foto",
  },
  video: "Video del progetto",
  awards: (count) => `${count} ${count === 1 ? "premio" : "premi"}`,
  notFound: "Il topolino verde non ha trovato la pagina che cercavi...",
  backHome: "Torna alla home",
  language: "Lingua",
  home: "Home",
  menu: "Menu",
  tagline: ["La squadra che ", "vince", "."],
  rankSuffixes: ["º", "º", "º"],
  timeline: "La cronologia",
  atNationalSubject: "nel tema nazionale",
  teamsAtStart: (count) => `${count} squadre al via`,
  companyChallenges: "Sfide aziendali",
  inCompanyChallenge: "in una sfida aziendale",
  rules:
    "Ogni anno tutte le squadre ricevono un tema nazionale, e alcune aziende propongono anche delle sfide a cui ci si iscrive.",
  tryIt: "Provalo",
  edition: (year) => `L'edizione ${year}`,
};

const dictionaries: Record<Locale, Dictionary> = { fr, en, de, it };

export const getDictionary = (locale: Locale): Dictionary =>
  dictionaries[locale];
