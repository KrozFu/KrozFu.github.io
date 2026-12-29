import { ButtonLink } from '@/components/ui/button-link';
import type { Dictionary, Locale } from '@/i18n';
import { community } from '@/lib/site';

const goals = ['learning', 'hacking', 'development', 'bridge'] as const;

/** SentrySec is another brand: its logo goes as it is, on its own black background. */
export function Community({ locale, t }: { locale: Locale; t: Dictionary['homePage']['community'] }) {
  return (
    <section
      aria-labelledby="sentrysec-community"
      className="mx-auto grid max-w-[90rem] items-center gap-x-16 gap-y-8 px-4 pt-20 sm:px-6 md:grid-cols-[20rem_minmax(0,1fr)] lg:px-8 lg:pt-28"
    >
      <img
        src="/img/sentrysec-640.webp"
        alt={t.logo}
        width={640}
        height={640}
        loading="lazy"
        className="w-56 rounded-lg md:w-full"
      />
      <div>
        <h2 id="sentrysec-community" className="text-2xl font-semibold text-balance text-white sm:text-3xl">
          {t.title}
        </h2>
        <ul className="mt-6 grid gap-x-10 gap-y-3 text-soft lg:grid-cols-2">
          {goals.map((goal) => (
            <li key={goal} className="flex gap-3">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 bg-lime" />
              {t[goal]}
            </li>
          ))}
        </ul>
        <ButtonLink locale={locale} href={community.url} className="mt-8">
          {t.visit}
        </ButtonLink>
      </div>
    </section>
  );
}
