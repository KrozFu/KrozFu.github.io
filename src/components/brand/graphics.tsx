import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Lime band at 45 degrees that leaves from the bottom right corner. The parent needs `relative overflow-hidden`. */
export function Diagonal({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 270"
      preserveAspectRatio="xMaxYMax meet"
      className={cn('pointer-events-none absolute right-0 bottom-0 fill-lime', className)}
    >
      <path d="M0 270 L270 0 H300 V38 L68 270 Z" />
    </svg>
  );
}

/** Outline of the split shield, as a watermark. */
export function ShieldOutline({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="330 238 622 767" className={cn('pointer-events-none absolute fill-line', className)}>
      <path d="M615 238 L330 370 L330 690 C330 830 470 915 615 1005 L615 940 C500 866 385 800 385 690 L385 410 L615 303 Z" />
      <path d="M667 238 L952 370 L952 690 C952 750 930 790 900 828 L862 790 C885 760 897 730 897 690 L897 410 L667 303 Z" />
    </svg>
  );
}

export function Prompt({ children, id, className }: { children: ReactNode; id?: string; className?: string }) {
  return (
    <p id={id} className={cn('font-mono text-sm text-soft', className)}>
      <span aria-hidden className="mr-2 text-lime">
        $
      </span>
      {children}
    </p>
  );
}
