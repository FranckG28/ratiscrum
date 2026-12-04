import Sidebar from "@/app/sidebar";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { notFound } from "next/navigation";
import "../globals.css";
import localFont from "next/font/local";
import { Metadata } from "next/types";
import { appName, appUrl } from "../manifest";
import getSortedEventPreviews from "../actions/getSortedEventPreviews";
import { Analytics } from "@vercel/analytics/react";

const font = localFont({
  src: "../../../public/fonts/Switzer-Variable.woff2",
  variable: "--font-switzer",
  display: "swap",
});

export function generateMetadata({
  params,
}: {
  params: { lang: string };
}): Metadata {
  if (!isLocale(params.lang)) {
    return {};
  }

  const { description, ogLocale } = getDictionary(params.lang);

  return {
    title: appName,
    metadataBase: new URL(appUrl),
    description: description,
    authors: {
      name: appName,
      url: appUrl,
    },
    openGraph: {
      title: appName,
      description: description,
      url: appUrl,
      siteName: appName,
      images: [
        {
          url: `/og.png`,
          width: 800,
          height: 600,
        },
      ],
      locale: ogLocale,
      type: "website",
    },
    icons: {
      icon: `/favicon-512.png`,
      shortcut: `/favicon192.png`,
      apple: `/favicon-512.png`,
      other: {
        rel: "apple-touch-icon-precomposed",
        url: `/favicon-512.png`,
      },
    },
    manifest: "manifest.json",
  };
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: string };
}) {
  if (!isLocale(params.lang)) {
    return notFound();
  }

  const previews = await getSortedEventPreviews(params.lang);

  return (
    <html
      lang={params.lang}
      className={`h-full ${font.variable} antialiased dark`}
      suppressHydrationWarning
    >
      <head />
      <body className="bg-slate-100 dark:bg-slate-900 transition-colors flex w-screen overflow-x-hidden min-h-screen">
        <Sidebar events={previews} locale={params.lang} />

        {/* --gutter: from main's edge to the content column below (max-w-6xl,
            px-8), for what runs out to main's edges. */}
        <main className="flex-1 overflow-x-hidden [container-type:inline-size] [--gutter:calc((100cqw_-_min(100cqw,_72rem))_/_2_+_2rem)]">
          <div className="mx-auto max-w-6xl py-8 px-8 max-lg:pt-20">
            {children}
          </div>

          <footer className="py-3 border-t border-slate-500/20">
            <p className="text-center text-slate-500 text-sm">
              © Ratiscrum 🐀 - {new Date().getFullYear()}
            </p>
          </footer>

          <Analytics />
        </main>
      </body>
    </html>
  );
}
