export const locales = ["fr", "en", "de", "it"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** The default locale has unprefixed URLs, which next.config.js rewrites to it. */
export const localePath = (locale: Locale, slug?: string | null): string => {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return slug ? `${prefix}/${slug}` : prefix || "/";
};

/** Holds the language picked in the navbar. */
export const localeCookie = "lang";

/**
 * The browser's favourite language among ours. A browser that asks only for other
 * languages gets English, and a request that names none gets French.
 */
export const preferredLocale = (acceptLanguage: string | null): Locale => {
  if (!acceptLanguage) {
    return defaultLocale;
  }

  const wanted = acceptLanguage
    .split(",")
    .map((entry) => {
      const [tag, q] = entry.trim().split(";q=");
      return { language: tag.split("-")[0].toLowerCase(), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  return wanted.map(({ language }) => language).find(isLocale) ?? "en";
};
