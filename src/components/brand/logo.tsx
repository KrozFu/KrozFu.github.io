import { cn } from '@/lib/cn';
import { brandTagline } from '@/styles/brand.generated';
import { lockup, taglineTop } from './lockup-geometry';

/** The split shield. Decorative by default: pass `alt` when it stands alone. */
export function Isotype({ className, alt = '' }: { className?: string; alt?: string }) {
  return (
    <img src="/brand/logo/krozfu-isotype-color.svg" alt={alt} width={622} height={767} className={cn('w-auto', className)} />
  );
}

export function Wordmark({ className, alt = 'krozfu' }: { className?: string; alt?: string }) {
  return (
    <img src="/brand/logo/krozfu-wordmark-white.svg" alt={alt} width={632} height={160} className={cn('w-auto', className)} />
  );
}

/** SECURE • AUTOMATE • DELIVER as text, so it always uses the brand font. */
export function Tagline({ className }: { className?: string }) {
  return (
    <p className={cn('font-medium tracking-tagline whitespace-nowrap text-lime uppercase', className)}>{brandTagline}</p>
  );
}

const em = (units: number) => `${units / lockup.tagline.fontSize}em`;

/**
 * The horizontal brand lockup, built from the isotype, the wordmark and the tagline as HTML text:
 * the lockup SVG file holds that text, and an <img> cannot use the fonts of the page.
 * The font size is the one of the tagline, and the rest follows: set it with a text-* class.
 */
export function Lockup({ className }: { className?: string }) {
  const { wordmark, tagline } = lockup;
  return (
    <div className={cn('relative', className)} style={{ width: em(lockup.width), height: em(lockup.height) }}>
      <Isotype className="h-full" />
      <div className="absolute" style={{ left: em(wordmark.left), top: em(wordmark.top), height: em(wordmark.height) }}>
        <Wordmark className="h-full max-w-none" />
      </div>
      {/* The official file has no tracking after its spaces, nor after the last letter */}
      <p
        className="absolute -translate-x-1/2 leading-none font-medium whitespace-nowrap text-lime uppercase"
        style={{
          left: em(tagline.center + tagline.letterSpacing / 2),
          top: em(taglineTop),
          letterSpacing: em(tagline.letterSpacing),
          wordSpacing: em(-tagline.letterSpacing),
        }}
      >
        {brandTagline}
      </p>
    </div>
  );
}
