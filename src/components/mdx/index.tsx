import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import type { ComponentProps } from 'react';
import { Callout } from './callout';
import { Mermaid } from './mermaid';

function Image({ alt = '', ...props }: ComponentProps<'img'>) {
  return <img alt={alt} loading="lazy" decoding="async" {...props} />;
}

export function getMDXComponents(): MDXComponents {
  return { ...defaultMdxComponents, img: Image, Callout, Mermaid };
}
