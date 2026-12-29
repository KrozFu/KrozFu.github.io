import type { Metadata } from 'next';
import { Prompt } from '@/components/brand/graphics';
import { Lockup } from '@/components/brand/logo';
import { ButtonLink } from '@/components/ui/button-link';
import { EntryCard } from '@/components/ui/card';
import { PageHero } from '@/components/ui/page-hero';
import { SectionHeading } from '@/components/ui/section-heading';
import { getDictionary, type Locale } from '@/i18n';
import { homePaths } from '@/i18n/config';
import { getLatestEntries } from '@/lib/content';
import { designedMetadata } from '@/lib/designed-pages';
import { site } from '@/lib/site';
import { Channels } from './channels';
import { Community } from './community';
import { Explore } from './explore';
import { FocusAreas } from './focus-areas';
import { Pillars } from './pillars';

export function homeMetadata(locale: Locale): Metadata {
  return {
    ...designedMetadata(homePaths[locale]),
    title: { absolute: `${site.name} | ${getDictionary(locale).meta.topic}` },
  };
}

/** The home page of every language: the same design, with the texts of src/i18n. */
export function HomePage({ locale }: { locale: Locale }) {
  const { hero, pillars, latest, explore, focus, community, channels } = getDictionary(locale).homePage;
  return (
    <>
      <PageHero
        background="hero"
        size="tall"
        title={site.name}
        titleId="krozfu"
        before={
          <>
            <Lockup className="text-[0.625rem] sm:text-xs" />
            <Prompt id="whoami" className="mt-12 mb-2 lg:mt-16">whoami</Prompt>
          </>
        }
        description={
          <>
            <p>
              {hero.greeting} <strong className="font-semibold text-white">Juan Carlos Charfuelan</strong>
              {hero.introduction}
            </p>
            <p className="mt-4 text-sm text-muted">{hero.roles}</p>
          </>
        }
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink locale={locale} href="/writeups/">
            {hero.writeups}
          </ButtonLink>
          <ButtonLink locale={locale} href="/courses/" variant="secondary">
            {hero.courses}
          </ButtonLink>
        </div>
      </PageHero>

      <Pillars t={pillars} />

      <section className="mx-auto max-w-[90rem] px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
        <SectionHeading description={latest.note}>{latest.title}</SectionHeading>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {getLatestEntries(6).map((entry) => (
            <li key={entry.url} className="grid">
              <EntryCard locale={locale} entry={entry} showSection />
            </li>
          ))}
        </ul>
      </section>

      <Explore t={explore} />
      <FocusAreas locale={locale} t={focus} />
      <Community locale={locale} t={community} />
      <Channels locale={locale} t={channels} />
    </>
  );
}
