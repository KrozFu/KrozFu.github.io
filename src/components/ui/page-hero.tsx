import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type HeroBackground = 'hero' | 'courses' | 'projects' | 'writeups';

export interface PageHeroProps {
  /** The subject of every image is on its right side: keep the text on the left */
  background: HeroBackground;
  title: ReactNode;
  /** Keeps old links to the title working */
  titleId?: string;
  /** Above the title: breadcrumbs, or the prompt on the home page */
  before?: ReactNode;
  description?: ReactNode;
  /** Extra content under the description */
  children?: ReactNode;
  /** `tall` is for the home page */
  size?: 'default' | 'tall';
  className?: string;
}

/** Top of a designed page, with its H1 over a brand background. */
export function PageHero({
  background,
  title,
  titleId,
  before,
  description,
  children,
  size = 'default',
  className,
}: PageHeroProps) {
  return (
    <section className={cn('relative isolate overflow-hidden border-b border-line', className)}>
      <img
        src={`/brand/backgrounds/${background}-1280.webp`}
        srcSet={`/brand/backgrounds/${background}-1280.webp 1280w, /brand/backgrounds/${background}-2560.webp 2560w`}
        sizes="100vw"
        width={2560}
        height={1440}
        alt=""
        // An eager image would be preloaded by every page that prefetches this one.
        loading="lazy"
        className="absolute inset-0 -z-20 size-full object-cover object-[80%_40%] opacity-45 md:object-[right_40%] lg:opacity-100"
      />
      <div aria-hidden className="absolute inset-0 -z-10 hero-scrim" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-ink to-transparent" />
      <div
        className={cn(
          'mx-auto flex max-w-[90rem] flex-col justify-center px-4 sm:px-6 lg:px-8',
          size === 'tall' ? 'min-h-[34rem] py-16 lg:min-h-[42rem]' : 'min-h-[20rem] py-12 lg:min-h-[24rem]',
        )}
      >
        <div className="max-w-2xl">
          {before}
          <h1
            id={titleId}
            className={cn(
              'font-bold text-balance text-white',
              size === 'tall' ? 'text-6xl tracking-tight sm:text-7xl lg:text-8xl' : 'text-4xl sm:text-5xl',
            )}
          >
            {title}
          </h1>
          {description && <div className="mt-4 text-lg leading-relaxed text-soft">{description}</div>}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
