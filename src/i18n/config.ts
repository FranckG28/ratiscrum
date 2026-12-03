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
