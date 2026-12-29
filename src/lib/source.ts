import { type InferPageType, loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';
import { contentSchema } from './schema';

const docs = defineDocs({
  dir: 'content',
  docs: { schema: contentSchema },
});

export const source = loader(docs.toFumadocsSource(), {
  baseUrl: '/',
});

/**
 * The published form of a page URL. Fumadocs and the meta.json files leave out the last slash;
 * next/link adds it, but canonicals, the sitemap and the search index need this.
 */
export function publicUrl(url: string): string {
  return url.endsWith('/') ? url : `${url}/`;
}

export type ContentPage = InferPageType<typeof source>;
