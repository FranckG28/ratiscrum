"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import RatFlag from "@/components/rat-flag";
import { Locale, localeCookie, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const names: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  de: "Deutsch",
  it: "Italiano",
};

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const segment = useSelectedLayoutSegment();

  return (
    <details className="relative">
      <summary
        aria-label={`${getDictionary(locale).language} : ${names[locale]}`}
        className="list-none [&::-webkit-details-marker]:hidden cursor-pointer rounded-lg p-1 hover:bg-slate-500/20"
      >
        <RatFlag locale={locale} />
      </summary>
      <ul className="absolute right-0 top-full z-10 mt-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1 shadow-xl">
        {locales.map((item) => (
          <li key={item}>
            {/* A plain anchor reloads the document, so <html lang> follows. */}
            <a
              href={localePath(item, segment)}
              hrefLang={item}
              lang={item}
              aria-current={item === locale ? "true" : undefined}
              onClick={() => {
                document.cookie = `${localeCookie}=${item}; path=/; max-age=31536000; samesite=lax`;
              }}
              className="flex items-center gap-2 rounded-md px-2 py-1 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-500/20 aria-[current]:font-semibold"
            >
              <RatFlag locale={item} />
              {names[item]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
