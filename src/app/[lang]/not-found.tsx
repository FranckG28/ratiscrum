"use client";

import Button from "@/components/button";
import Ratilogo from "@/components/ratiscrum-logo";
import { defaultLocale, isLocale, localePath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { useParams } from "next/navigation";

export default function NotFound() {
  const { lang } = useParams<{ lang: string }>();
  const locale = isLocale(lang) ? lang : defaultLocale;
  const t = getDictionary(locale);

  return (
    <div className="h-screen w-full flex flex-col gap-4 items-center justify-center">
      <Ratilogo />

      <p className="dark:text-slate-300 text-slate-800">{t.notFound} </p>

      <div className="hidden">
        <audio autoPlay>
          <source src={"/RAT_VERT.mp3"} type="audio/mp3" />
        </audio>
      </div>

      <Button href={localePath(locale)} style="primary">
        {t.backHome}
      </Button>
    </div>
  );
}
