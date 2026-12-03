import { Locale } from "./config";

const fr = {
  description: "Les rats ne font pas des chats",
  ogLocale: "fr_FR",
  aboutTitle: "Qui sommes-nous ?",
  about:
    "Ratiscrum est notre équipe pour la Nuit de l'info, un défi national où des équipes étudiantes ont une seule nuit pour concevoir et mettre en ligne un projet web, sur un sujet dévoilé au lancement. Chaque page raconte une édition : le sujet, notre réponse et l'équipe.",
  inProgress: "Page en cours : cette édition se déroule en ce moment",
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
  aboutTitle: "Who are we?",
  about:
    "Ratiscrum is our team for the Nuit de l'info, a French national challenge where student teams have a single night to design and ship a web project on a subject revealed at kick-off. Each page tells one edition: the subject, our answer and the team.",
  inProgress: "Work in progress: this edition is happening right now",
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
  aboutTitle: "Wer sind wir?",
  about:
    "Ratiscrum ist unser Team für die Nuit de l'info, einen landesweiten Wettbewerb in Frankreich: Studierendenteams haben eine einzige Nacht, um ein Webprojekt zu einem Thema zu entwerfen und zu veröffentlichen, das erst beim Start bekannt gegeben wird. Jede Seite erzählt eine Ausgabe: das Thema, unsere Antwort und das Team.",
  inProgress: "Seite in Arbeit: Diese Ausgabe läuft gerade",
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
  aboutTitle: "Chi siamo?",
  about:
    "Ratiscrum è la nostra squadra per la Nuit de l'info, una sfida nazionale francese in cui squadre di studenti hanno una sola notte per progettare e pubblicare un progetto web, su un tema svelato al via. Ogni pagina racconta un'edizione: il tema, la nostra risposta e la squadra.",
  inProgress: "Pagina in corso: questa edizione si sta svolgendo ora",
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
