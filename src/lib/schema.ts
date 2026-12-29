import { z } from 'zod';

export const difficulties = ['easy', 'medium', 'hard'] as const;
export type Difficulty = (typeof difficulties)[number];

export const kinds = ['article', 'writeup', 'course'] as const;
export type Kind = (typeof kinds)[number];

// YAML may parse an unquoted date into a Date.
const isoDate = z.preprocess(
  (value) => (value instanceof Date ? value.toISOString().slice(0, 10) : value),
  z.iso.date(),
);

export const contentSchema = z.strictObject({
  title: z.string().min(1),
  description: z.string().min(70).max(160),
  /** Language of the title and the body, when it is not Spanish */
  lang: z.enum(['en']).optional(),
  kind: z.enum(kinds),
  date: isoDate,
  platform: z.string().optional(),
  category: z.string().optional(),
  difficulty: z.enum(difficulties).optional(),
  /** Only for an entry between two levels, like [easy, medium]. `difficulty` is the one that the filters use */
  difficultyRange: z.tuple([z.enum(difficulties), z.enum(difficulties)]).optional(),
  os: z.string().optional(),
  tools: z.array(z.string()).default([]),
  topics: z.array(z.string()).default([]),
  facts: z.array(z.strictObject({ label: z.string(), value: z.string() })).default([]),
});
