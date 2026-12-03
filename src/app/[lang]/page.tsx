import { notFound, redirect } from "next/navigation";
import { isLocale, localePath } from "@/i18n/config";
import getSortedEventPreviews from "../actions/getSortedEventPreviews";

export default async function Page({ params }: { params: { lang: string } }) {
  if (!isLocale(params.lang)) {
    return notFound();
  }

  const [latest] = await getSortedEventPreviews(params.lang);

  redirect(localePath(params.lang, latest.slug));
}
