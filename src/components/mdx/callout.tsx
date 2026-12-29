import { CircleCheck, ClipboardList, Info, Lightbulb, NotebookPen, OctagonAlert, TriangleAlert, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { InlineMarkdown } from '@/components/ui/inline-markdown';
import { cn } from '@/lib/cn';

export type CalloutType = 'abstract' | 'info' | 'note' | 'tip' | 'success' | 'warning' | 'danger';

const types: Record<CalloutType, { name: string; Icon: LucideIcon; color: string; border: string }> = {
  abstract: { name: 'Resumen', Icon: ClipboardList, color: 'text-muted', border: 'border-l-muted' },
  info: { name: 'Información', Icon: Info, color: 'text-muted', border: 'border-l-muted' },
  note: { name: 'Nota', Icon: NotebookPen, color: 'text-muted', border: 'border-l-muted' },
  tip: { name: 'Consejo', Icon: Lightbulb, color: 'text-lime', border: 'border-l-lime' },
  success: { name: 'Logrado', Icon: CircleCheck, color: 'text-lime', border: 'border-l-lime' },
  warning: { name: 'Advertencia', Icon: TriangleAlert, color: 'text-white', border: 'border-l-white' },
  danger: { name: 'Peligro', Icon: OctagonAlert, color: 'text-danger', border: 'border-l-danger' },
};

export interface CalloutProps {
  type?: CalloutType;
  /** Accepts inline markdown. Defaults to the Spanish name of the type */
  title?: string;
  children?: ReactNode;
}

export function Callout({ type = 'note', title, children }: CalloutProps) {
  const { name, Icon, color, border } = types[type];
  return (
    <div role="note" className={cn('my-6 rounded-lg border border-l-4 border-line bg-surface px-4 py-3', border)}>
      <p className="!my-0 flex items-start gap-2 font-semibold text-white">
        <Icon aria-hidden className={cn('mt-1 size-5 shrink-0', color)} />
        <span className="min-w-0">
          <InlineMarkdown>{title || name}</InlineMarkdown>
        </span>
      </p>
      {children && <div className="prose-no-margin mt-2">{children}</div>}
    </div>
  );
}
