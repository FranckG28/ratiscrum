"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { Locale, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const segment = useSelectedLayoutSegment();

  return (
    <nav
      aria-label={getDictionary(locale).language}
      className="flex justify-end gap-1 mb-4"
    >
      {locales.map((item) => (
        // A plain anchor reloads the document, so <html lang> follows.
        <a
          key={item}
          href={localePath(item, segment)}
          hrefLang={item}
          aria-current={item === locale ? "page" : undefined}
          className={`rounded-lg px-3 py-1 text-sm font-medium uppercase transition ${
            item === locale
              ? "bg-indigo-500 text-white"
              : "text-slate-600 dark:text-slate-400 hover:bg-slate-500/20"
          }`}
        >
          {item}
        </a>
      ))}
    </nav>
  );
}
