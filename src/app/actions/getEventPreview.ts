import { defaultLocale, Locale } from "@/i18n/config";
import { EventPreview } from "@/models/event-preview";
import { notFound } from "next/navigation";
import { eventsPath } from "../config";
import { fileExists } from "./files";
import parseMdx from "./parseMdx";

export default async function getEventPreview(slug: string, locale: Locale): Promise<{
    event: EventPreview;
    mdx: any;
}> {

    const path = `${eventsPath}${slug}.mdx`;

    if (!await fileExists(path)) {
        return notFound();
    }

    const original = await parseMdx(path);

    // A translation holds the text only: its frontmatter overrides the French one.
    const translationPath = `${eventsPath}${locale}/${slug}.mdx`;
    const translation = locale !== defaultLocale && await fileExists(translationPath)
        ? await parseMdx(translationPath)
        : original;

    const mdxSource = {
        ...translation,
        frontmatter: { ...original.frontmatter, ...translation.frontmatter },
    };

    const time = Date.parse(mdxSource.frontmatter.date as string);

    if (!time) {
        throw new Error(`Invalid date for article: ${slug}. Expected format: YYYY-MM-DD.`);
    }

    return {
        event: {
            slug: slug,
            ...mdxSource.frontmatter,
            date: new Date(time),
            rewardsCount: (mdxSource.frontmatter.rewards as [] ?? []).length,
        } as unknown as EventPreview,
        mdx: mdxSource,
    };
}