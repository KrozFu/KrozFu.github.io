import { cn } from '@/lib/cn';
import { brandTagline } from '@/styles/brand.generated';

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
