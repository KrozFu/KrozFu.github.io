import { remarkStructureDefaultOptions } from 'fumadocs-core/mdx-plugins';
import { defineConfig } from 'fumadocs-mdx/config';
import { codeTheme } from './src/lib/code-theme';

export default defineConfig({
  mdxOptions: {
    // Keep the public URL of each image instead of a hashed copy.
    remarkImageOptions: { useImport: false, external: false },
    // Code too: the search index picks its lines (src/lib/search-records.ts).
    remarkStructureOptions: { types: [...(remarkStructureDefaultOptions.types as string[]), 'code'] },
    rehypeCodeOptions: {
      themes: { light: codeTheme, dark: codeTheme },
      langAlias: { cmd: 'bat', text: 'plaintext' },
    },
  },
});
