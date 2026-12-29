import type { Metadata } from 'next';
import type { HeroBackground } from '@/components/ui/page-hero';
import { getDictionary, type Locale } from '@/i18n';
import { defaultLocale } from '@/i18n/config';
import { contentImage, pageMetadata } from './metadata';
import { site } from './site';

export interface DesignedPage {
  title: string;
  description: string;
  background: HeroBackground;
  /** Small text above the title of the share image */
  label?: string;
  /** Language of the page. Spanish by default */
  locale?: Locale;
}

/** Pages that are not in content/, by path. The sitemap, the metadata and the share images use this list. */
export const designedPages = {
  '/': {
    title: site.name,
    description: getDictionary('es').meta.description,
    background: 'hero',
    label: getDictionary('es').meta.topic,
  },
  '/en/': {
    title: site.name,
    description: getDictionary('en').meta.description,
    background: 'hero',
    label: getDictionary('en').meta.topic,
    locale: 'en',
  },
  '/courses/': {
    title: 'Courses',
    description: 'Material de mis cursos de lenguajes de programación y sistemas operativos: sesiones, comandos, laboratorios y guías.',
    background: 'courses',
  },
  '/articles/': {
    title: 'Projects',
    description: 'Tutoriales y proyectos de infraestructura, redes, ciberseguridad e inteligencia artificial, documentados paso a paso.',
    background: 'projects',
  },
  '/writeups/': {
    title: 'Writeups',
    description: 'Colección de resoluciones de máquinas y retos de CTF de HackTheBox, TryHackMe y Fluid Attacks, organizadas por plataforma.',
    background: 'writeups',
  },
  '/writeups/hackthebox/': {
    title: 'HackTheBox',
    description: 'Writeups de máquinas y challenges de HackTheBox: Windows, Linux y Active Directory, y retos de Pwn, Coding, Hardware e IA/ML.',
    background: 'writeups',
  },
  '/writeups/ctf-fluidattacks/': {
    title: 'Fluid Attacks CTF',
    description: 'Retos resueltos de las distintas ediciones del CTF de Fluid Attacks, con el análisis, los scripts y la explotación de cada uno.',
    background: 'writeups',
  },
  '/writeups/ctf-fluidattacks/2026-2/': {
    title: 'Fluid Attacks CTF 2026-2',
    description: 'Writeups de la edición 2026-2 del CTF de Fluid Attacks: retos de API, criptografía y mobile resueltos paso a paso.',
    background: 'writeups',
  },
} satisfies Record<string, DesignedPage>;

export type DesignedPath = keyof typeof designedPages;

export const designedPaths = Object.keys(designedPages) as DesignedPath[];

export function designedLocale(path: DesignedPath): Locale {
  const page: DesignedPage = designedPages[path];
  return page.locale ?? defaultLocale;
}

export function designedSlugs(path: DesignedPath): string[] {
  return path === '/' ? ['home'] : path.split('/').filter(Boolean);
}

export function designedMetadata(path: DesignedPath): Metadata {
  const { title, description } = designedPages[path];
  return pageMetadata({ title, description, path, image: contentImage(designedSlugs(path)), locale: designedLocale(path) });
}
