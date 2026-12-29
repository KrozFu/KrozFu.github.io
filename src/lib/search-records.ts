import type { StructuredData } from 'fumadocs-core/mdx-plugins';

type Content = StructuredData['contents'][number];

/** A search result shows one record, so long outputs are split. */
const LINES_PER_RECORD = 6;

/** Splits the code blocks of a page into short records, without the lines that the page repeats. */
export function splitCode(contents: Content[]): Content[] {
  const seen = new Set<string>();
  return contents.flatMap((record) => {
    const fence = /^(`{3,}|~{3,})[^\n]*\n/.exec(record.content);
    if (!fence) return [record];

    const lines = record.content
      .slice(fence[0].length)
      .replace(/\n[ \t]*[`~]{3,}\s*$/, '')
      .split('\n')
      .map((line) => line.trim().replace(/\s+/g, ' '))
      .filter((line) => /[\p{L}\p{N}]/u.test(line) && !seen.has(line) && seen.add(line));

    const records: Content[] = [];
    for (let i = 0; i < lines.length; i += LINES_PER_RECORD) {
      const code = lines.slice(i, i + LINES_PER_RECORD).join('\n');
      records.push({ heading: record.heading, content: `${fence[1]}text\n${code}\n${fence[1]}` });
    }
    return records;
  });
}
