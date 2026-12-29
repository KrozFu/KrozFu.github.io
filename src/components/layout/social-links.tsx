import { SocialIcon } from '@/components/brand/social-icon';
import { getDictionary, type Locale } from '@/i18n';
import { cn } from '@/lib/cn';
import { socials } from '@/lib/site';

export function SocialLinks({ locale, className }: { locale: Locale; className?: string }) {
  return (
    <ul className={cn('flex flex-wrap gap-1', className)}>
      {socials.map(({ id, label, url }) => (
        <li key={id}>
          <a
            href={url}
            target="_blank"
            rel="me noopener"
            aria-label={`${label} ${getDictionary(locale).opensInNewTab}`}
            className="flex size-11 items-center justify-center rounded-md text-muted transition-colors hover:text-lime"
          >
            <SocialIcon id={id} />
          </a>
        </li>
      ))}
    </ul>
  );
}
