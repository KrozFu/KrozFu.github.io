import type { MetadataRoute } from 'next';
import { hreflangs } from '@/i18n/config';
import { getEntries } from '@/lib/content';
import { designedPaths } from '@/lib/designed-pages';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [...designedPaths, ...getEntries().map(({ url }) => url)].map((path) => {
    const translations = hreflangs(path);
    if (!translations) return { url: site.url + path };
    const languages = Object.fromEntries(Object.entries(translations).map(([lang, url]) => [lang, site.url + url]));
    return { url: site.url + path, alternates: { languages } };
  });
}
