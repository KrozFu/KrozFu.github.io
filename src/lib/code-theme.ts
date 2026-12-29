import type { HighlightsOptions } from 'fumadocs-core/highlight/highlights';
import { brandColors as c } from '../styles/brand.generated';

type Theme = Extract<HighlightsOptions['theme'], { style: unknown }>;

/** Syntax highlighting with brand tokens only. */
export const codeTheme: Theme = {
  name: 'KrozFu',
  appearance: 'dark',
  style: {
    background: c.surface,
    text: c.textSoft,
    'editor.background': c.surface,
    'editor.foreground': c.textSoft,
    syntax: {
      comment: { color: c.muted, font_style: 'italic' },
      string: { color: c.lime },
      'text.literal': { color: c.lime },
      keyword: { color: c.white, font_weight: 700 },
      preproc: { color: c.white, font_weight: 700 },
      tag: { color: c.white, font_weight: 700 },
      function: { color: c.white },
      constructor: { color: c.white },
      title: { color: c.white, font_weight: 700 },
      type: { color: c.white },
      attribute: { color: c.muted },
      constant: { color: c.lime },
      boolean: { color: c.lime },
      number: { color: c.lime },
      operator: { color: c.muted },
      punctuation: { color: c.muted },
      property: { color: c.white },
      variable: { color: c.textSoft },
      link_uri: { color: c.lime },
      emphasis: { color: c.textSoft, font_style: 'italic' },
      'emphasis.strong': { color: c.white, font_weight: 700 },
      'diff.plus': { color: c.lime },
      'diff.minus': { color: c.danger },
    },
  },
};
