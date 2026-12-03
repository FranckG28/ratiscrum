"use server";

import EventPage from "./EventPage";
import { getAllSlugs } from "../../actions/getAllSlugs";
import getEvent from "../../actions/getEvent";
import { Metadata, ResolvingMetadata } from "next";
import { defaultOg } from "../../config";
import { appName, appUrl } from "../../manifest";
import { fileExists } from "../../actions/files";
import { notFound } from "next/navigation";
import { isLocale, localePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

type Params = { lang: string; slug: string };

export default async function Page({ params }: { params: Params }) {
  if (!isLocale(params.lang)) {
    return notFound();
  }

  const { mdx, event } = await getEvent(params.slug, params.lang);

  return <EventPage article={event} mdx={mdx} locale={params.lang} />;
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: { params: Params },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const slugs = await getAllSlugs();

  const { lang, slug } = params;

  if (!isLocale(lang) || !slugs.includes(slug)) {
    return notFound();
  }

  const { event } = await getEvent(slug, lang);

  let ogImagePath = `/events/${slug}/og.png`;

  if (await fileExists(`./public${ogImagePath}`)) {
    ogImagePath = defaultOg;
  }

  const previousMetadata = await parent;
  const previousImages = previousMetadata.openGraph?.images || [];

  const title = `${event.name} - ${appName}`;

  return {
    ...previousImages,
    title,
    description: event.excerpt,
    keywords: [
      appName,
      ...event.name.split(" "),
      ...event.excerpt.split(" "),
      ...event.technologies.replace(", ", " ").split(" "),
      ...event.location.replace(", ", " ").split(" "),
      ...(event.tags ?? []),
    ],
    alternates: {
      canonical: localePath(lang, slug),
      languages: Object.fromEntries(
        locales.map((item) => [item, localePath(item, slug)])
      ),
    },
    applicationName: appName,
    creator: appName,
    publisher: appName,
    openGraph: {
      title,
      description: event.excerpt,
      url: `${appUrl}${localePath(lang, slug)}`,
      siteName: appName,
      images: previousImages,
      locale: getDictionary(lang).ogLocale,
      type: "article",
    },
  };
}
