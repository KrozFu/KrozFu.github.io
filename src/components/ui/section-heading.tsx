import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface SectionHeadingProps {
  children: ReactNode;
  description?: ReactNode;
  as?: 'h2' | 'h3';
  id?: string;
  className?: string;
}

export function SectionHeading({ children, description, as: As = 'h2', id, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-2xl', className)}>
      <As id={id} className={cn('font-semibold text-balance text-white', As === 'h2' ? 'text-2xl sm:text-3xl' : 'text-xl')}>
        {children}
      </As>
      {description && <p className="mt-2 text-muted">{description}</p>}
    </div>
  );
}

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('text-xs font-semibold tracking-label text-lime uppercase', className)}>{children}</p>;
}
