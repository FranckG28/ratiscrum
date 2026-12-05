import Tagline from "@/components/tagline";
import TimelineEntry from "@/components/timeline-entry";
import YearColumns from "@/components/year-columns";
import { isLocale, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { Event } from "@/models/event";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { imagesInFolder } from "../actions/files";
import getSortedEventPreviews from "../actions/getSortedEventPreviews";
import { assetsPath } from "../config";

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  if (!isLocale(params.lang)) {
    return {};
  }

  return {
    alternates: {
      canonical: localePath(params.lang),
      languages: Object.fromEntries(
        locales.map((item) => [item, localePath(item)])
      ),
    },
  };
}

export default async function Page({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) {
    return notFound();
  }

  const locale = params.lang;
  const t = getDictionary(locale);

  // Previews carry the whole frontmatter of each edition.
  const events = (await getSortedEventPreviews(locale)) as Event[];

  const images = await Promise.all(
    events.map(async (event) => {
      const [first] = await imagesInFolder(
        `${assetsPath}events/${event.slug}/project/`
      );
      return first;
    })
  );

  return (
    <div className="flex flex-col gap-20 selection:bg-indigo-500/40">
      <section className="flex flex-col gap-6">
        <header className="flex flex-col gap-2">
          <h1 className="text-balance text-5xl font-bold tracking-tighter text-white xl:text-7xl 2xl:text-8xl">
            <Tagline parts={t.tagline} />
          </h1>
          <p className="max-w-3xl text-lg text-slate-300">
            {t.about} {t.rules}
          </p>
        </header>
        <YearColumns events={events} locale={locale} />
      </section>

      <section aria-labelledby="timeline" className="flex flex-col gap-8">
        <h2
          id="timeline"
          className="text-3xl font-semibold tracking-tight text-white"
        >
          {t.timeline}
        </h2>
        <ol>
          {events.map((event, index) => (
            <TimelineEntry
              key={event.slug}
              event={event}
              image={images[index]}
              locale={locale}
              isLast={index === events.length - 1}
            />
          ))}
        </ol>
      </section>
    </div>
  );
}
