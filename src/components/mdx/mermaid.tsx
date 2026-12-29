'use client';

import { useEffect, useId, useState } from 'react';
import { brandColors as c } from '@/styles/brand.generated';

export interface MermaidProps {
  chart: string;
  /** What the diagram shows, for people who cannot see it */
  title?: string;
}

export function Mermaid({ chart, title = 'Diagrama' }: MermaidProps) {
  const id = `mermaid-${useId().replace(/[^\w-]/g, '')}`;
  const [svg, setSvg] = useState<string>();

  useEffect(() => {
    let cancelled = false;

    async function draw() {
      const [{ default: mermaid }] = await Promise.all([import('mermaid'), document.fonts.ready]);
      mermaid.initialize({
        startOnLoad: false,
        securityLevel: 'strict',
        theme: 'base',
        fontFamily: getComputedStyle(document.body).fontFamily,
        themeVariables: {
          darkMode: true,
          background: c.ink,
          mainBkg: c.surface,
          primaryColor: c.surface,
          primaryTextColor: c.white,
          primaryBorderColor: c.lime,
          secondaryColor: c.line,
          secondaryTextColor: c.white,
          secondaryBorderColor: c.muted,
          tertiaryColor: c.ink,
          tertiaryTextColor: c.textSoft,
          tertiaryBorderColor: c.line,
          lineColor: c.muted,
          textColor: c.textSoft,
          clusterBkg: c.ink,
          clusterBorder: c.line,
          titleColor: c.white,
          edgeLabelBackground: c.ink,
          noteBkgColor: c.line,
          noteTextColor: c.white,
          noteBorderColor: c.muted,
          errorBkgColor: c.surface,
          errorTextColor: c.danger,
        },
      });
      const result = await mermaid.render(id, chart.trim());
      if (!cancelled) setSvg(result.svg);
    }

    draw().catch((error: unknown) => console.error('No se pudo dibujar el diagrama', error));
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  // Until it is drawn, and without JavaScript, the source of the diagram stays readable.
  return (
    <figure
      data-mermaid=""
      tabIndex={0}
      aria-label={title}
      className="not-prose my-6 overflow-x-auto rounded-lg border border-line bg-ink p-4"
    >
      {svg ? (
        <div className="flex min-w-fit justify-center" dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <pre className="font-mono text-sm text-soft">{chart.trim()}</pre>
      )}
    </figure>
  );
}
