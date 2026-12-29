import type { ReactNode } from 'react';

const token = /(`+)(.+?)\1|\*\*(.+?)\*\*|(?<!\*)\*([^*\s][^*]*)\*|\[([^\]]*)\]\(([^)\s]+)\)/;

/** Renders `code`, **bold**, *italics* and [links](url) of a frontmatter value. */
export function InlineMarkdown({ children }: { children: string }) {
  return <>{render(children)}</>;
}

function render(text: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let rest = text;
  let key = 0;
  for (let match = token.exec(rest); match; match = token.exec(rest)) {
    const [raw, , code, bold, italic, label, href] = match;
    if (match.index > 0) nodes.push(rest.slice(0, match.index));
    key += 1;
    if (code !== undefined) {
      nodes.push(
        <code key={key} className="rounded border border-line bg-ink px-1 py-0.5 font-mono text-[0.875em]">
          {code.trim()}
        </code>,
      );
    } else if (bold !== undefined) {
      nodes.push(
        <strong key={key} className="font-semibold text-white">
          {render(bold)}
        </strong>,
      );
    } else if (italic !== undefined) {
      nodes.push(<em key={key}>{render(italic)}</em>);
    } else if (href !== undefined) {
      const external = /^https?:/.test(href);
      nodes.push(
        <a
          key={key}
          href={href}
          className="text-lime underline decoration-lime-25 underline-offset-4 hover:decoration-lime"
          {...(external && { target: '_blank', rel: 'noopener' })}
        >
          {render(label ?? '')}
        </a>,
      );
    }
    rest = rest.slice(match.index + raw.length);
  }
  if (rest) nodes.push(rest);
  return nodes;
}
