import { CodeXml, Server, ShieldCheck, Wrench } from 'lucide-react';
import { ShieldOutline } from '@/components/brand/graphics';
import { ButtonLink } from '@/components/ui/button-link';
import { SectionHeading } from '@/components/ui/section-heading';
import type { Dictionary, Locale } from '@/i18n';
import { profiles } from '@/lib/site';

const areas = [
  { id: 'security', icon: ShieldCheck },
  { id: 'tools', icon: Wrench },
  { id: 'servers', icon: Server },
  { id: 'backend', icon: CodeXml },
] as const;

export function FocusAreas({ locale, t }: { locale: Locale; t: Dictionary['homePage']['focus'] }) {
  return (
    <section className="relative isolate mt-20 overflow-hidden border-y border-line lg:mt-28">
      <ShieldOutline className="top-1/2 -left-32 -z-10 hidden h-[115%] -translate-y-1/2 opacity-40 lg:block" />
      <div className="mx-auto grid max-w-[90rem] gap-x-16 gap-y-12 px-4 py-16 sm:px-6 lg:grid-cols-[24rem_minmax(0,1fr)] lg:px-8 lg:py-24">
        <div className="lg:self-center">
          <SectionHeading id="areas-of-focus" description={t.goal}>
            {t.title}
          </SectionHeading>
          <h3 id="cybersecurity-platforms" className="mt-10 font-medium text-white">
            {t.profiles}
          </h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {Object.values(profiles).map(({ name, url }) => (
              <ButtonLink key={name} locale={locale} href={url} variant="secondary">
                {name}
              </ButtonLink>
            ))}
          </div>
        </div>
        <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
          {areas.map(({ id, icon: Icon }) => (
            <li key={id} className="border-t border-line pt-6">
              <Icon aria-hidden strokeWidth={1.75} className="size-7 text-lime" />
              <h3 className="mt-4 text-lg font-semibold text-white">{t[id].title}</h3>
              <p className="mt-2 leading-relaxed text-soft">{t[id].text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
