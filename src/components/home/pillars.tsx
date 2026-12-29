import type { Dictionary } from '@/i18n';

/** The words of the tagline, which is never translated */
const pillars = ['secure', 'automate', 'deliver'] as const;

export function Pillars({ t }: { t: Dictionary['homePage']['pillars'] }) {
  return (
    <section aria-label={t.label} className="border-b border-line bg-surface">
      <ul className="mx-auto grid max-w-[90rem] gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8 lg:py-12">
        {pillars.map((name) => (
          <li key={name} className="border-l-4 border-lime pl-5">
            <h2 className="text-lg font-semibold tracking-label text-white uppercase">{name}</h2>
            <p className="mt-1.5 leading-relaxed text-soft">{t[name]}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
