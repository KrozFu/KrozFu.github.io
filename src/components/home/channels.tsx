import { Diagonal } from '@/components/brand/graphics';
import { SocialIcon } from '@/components/brand/social-icon';
import { type Dictionary, getDictionary, type Locale } from '@/i18n';
import { channels } from '@/lib/site';

const list = ['youtube', 'twitch'] as const;

export function Channels({ locale, t }: { locale: Locale; t: Dictionary['homePage']['channels'] }) {
  return (
    <section className="mx-auto max-w-[90rem] px-4 pt-20 sm:px-6 lg:px-8 lg:pt-28">
      <div className="relative isolate overflow-hidden rounded-lg bg-surface px-6 pt-10 pb-28 sm:px-10 lg:py-14 lg:pr-96">
        <Diagonal className="-z-10 h-24 lg:h-full" />
        <h2 id="content-creation" className="text-2xl font-semibold text-balance text-white sm:text-3xl">
          {t.title}
        </h2>
        <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {list.map((id) => {
            const { name, handle, url } = channels[id];
            return (
              <li key={id}>
                <h3 className="flex items-center gap-3 text-lg font-semibold text-white">
                  <SocialIcon id={id} className="size-6 text-lime" />
                  {name}
                </h3>
                <p className="mt-2 leading-relaxed text-soft">{t[id]}</p>
                <a
                  href={url}
                  target="_blank"
                  rel="me noopener"
                  className="mt-3 inline-block rounded-sm py-1 font-mono text-sm text-lime underline decoration-lime-25 underline-offset-4 hover:decoration-lime"
                >
                  {handle}
                  <span className="sr-only"> {t.on} {name} {getDictionary(locale).opensInNewTab}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
