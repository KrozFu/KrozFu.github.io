import { difficultyName, getDictionary, type Locale } from '@/i18n';
import { cn } from '@/lib/cn';
import type { Difficulty } from '@/lib/schema';

const styles: Record<Difficulty, string> = {
  easy: 'border-lime text-lime',
  medium: 'border-white text-white',
  hard: 'border-danger text-danger',
};

export interface DifficultyBadgeProps {
  /** Language of the page */
  locale: Locale;
  difficulty: Difficulty;
  /** Both levels of an entry that is between two */
  range?: Difficulty[];
  className?: string;
}

export function DifficultyBadge({ locale, difficulty, range, className }: DifficultyBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap',
        styles[difficulty],
        className,
      )}
    >
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      <span className="sr-only">{getDictionary(locale).difficulty.label}: </span>
      {difficultyName(locale, difficulty, range)}
    </span>
  );
}
