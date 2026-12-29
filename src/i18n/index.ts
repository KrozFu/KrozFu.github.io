import type { Difficulty } from '@/lib/schema';
import type { Locale } from './config';
import { en } from './en';
import { type Dictionary, es } from './es';

const dictionaries: Record<Locale, Dictionary> = { es, en };

/** For server components: give client components only the texts they show. */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** 'Fácil', or 'Fácil/Media' for an entry between two levels. */
export function difficultyName(locale: Locale, difficulty: Difficulty, range: Difficulty[] = [difficulty]): string {
  return range.map((level) => getDictionary(locale).difficulty[level]).join('/');
}

export type { Dictionary, Locale };
