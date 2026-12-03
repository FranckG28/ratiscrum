import { MetadataRoute } from 'next'
import { localePath, locales } from '@/i18n/config';
import { getAllSlugs } from './actions/getAllSlugs';
import { appUrl } from './manifest';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

    const slugs = await getAllSlugs();

    // The undefined slug is the homepage.
    return [undefined, ...slugs].flatMap((slug) => locales.map((locale) => ({
        url: `${appUrl}${localePath(locale, slug)}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    })));

}
