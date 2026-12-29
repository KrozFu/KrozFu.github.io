import type { Metadata } from 'next';
import { Diagonal, Prompt } from '@/components/brand/graphics';
import { RootDocument, rootMetadata, rootViewport } from '@/components/layout/root-document';
import { ButtonLink } from '@/components/ui/button-link';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  ...rootMetadata('es'),
  title: `Página no encontrada | ${site.name}`,
  description: 'La página que buscas no existe o cambió de dirección.',
};
export const viewport = rootViewport;

/** 404.html, for every language: with two root layouts there is none it could inherit. */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="es">
      <div className="relative -mb-20 overflow-hidden">
        <Diagonal className="h-1/3 max-w-[45%] sm:h-2/3 lg:h-4/5" />
        <div className="relative mx-auto flex min-h-[max(34rem,100dvh-14rem)] max-w-[90rem] flex-col justify-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <Prompt>cat pagina.html</Prompt>
            <p className="mt-1 font-mono text-sm text-muted">cat: pagina.html: No such file or directory</p>
            <h1 className="mt-8 text-4xl font-bold text-balance text-white sm:text-6xl">Página no encontrada</h1>
            <p className="mt-5 text-lg leading-relaxed text-soft">
              La dirección no existe o cambió. Vuelve al inicio, o búscala con el buscador de arriba.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink locale="es" href="/">Volver al inicio</ButtonLink>
              <ButtonLink locale="es" href="/writeups/" variant="secondary">
                Ver writeups
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </RootDocument>
  );
}
