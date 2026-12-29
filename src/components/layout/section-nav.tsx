import type * as PageTree from 'fumadocs-core/page-tree';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/cn';
import { folderPath, splitTopics } from '@/lib/content';
import { folderIndexes } from '@/lib/site';

/** The pages of a section as a tree, with the folders of the current page open and separators as topic headings. */
export function SectionNav({ nodes, currentUrl }: { nodes: PageTree.Node[]; currentUrl: string }) {
  const { ungrouped, topics } = splitTopics(nodes);
  return (
    <>
      {ungrouped.length > 0 && <NodeList nodes={ungrouped} currentUrl={currentUrl} />}
      {topics.map((topic) => (
        <div key={topic.name} className="mt-5 first:mt-0">
          <p className="mb-1.5 px-2 text-sm font-semibold text-soft">{topic.name}</p>
          <div className="ml-2 border-l border-line pl-1">
            <NodeList nodes={topic.nodes} currentUrl={currentUrl} label={topic.name} />
          </div>
        </div>
      ))}
    </>
  );
}

function NodeList({ nodes, currentUrl, label }: { nodes: PageTree.Node[]; currentUrl: string; label?: string }) {
  return (
    <ul aria-label={label} className="flex flex-col gap-0.5 text-sm">
      {nodes.map((node, index) => (
        <li key={node.$id ?? index}>
          {node.type === 'page' && <PageLink node={node} active={node.url === currentUrl} />}
          {node.type === 'folder' && <Folder node={node} currentUrl={currentUrl} />}
        </li>
      ))}
    </ul>
  );
}

function PageLink({ node, active }: { node: PageTree.Item; active: boolean }) {
  return (
    <Link
      href={node.url}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'block rounded-md border-l-2 px-3 py-1.5 transition-colors',
        active ? 'border-lime bg-lime-12 font-medium text-white' : 'border-transparent text-muted hover:text-white',
      )}
    >
      {node.name}
    </Link>
  );
}

function Folder({ node, currentUrl }: { node: PageTree.Folder; currentUrl: string }) {
  const indexUrl = folderIndexes[folderPath(node) ?? ''];
  return (
    <details open={contains(node, currentUrl)}>
      <summary className="flex items-center gap-1.5 rounded-md px-2 py-1.5 font-medium text-soft hover:text-white">
        <ChevronRight
          aria-hidden
          className="size-4 shrink-0 text-muted transition-transform [details[open]>summary>&]:rotate-90"
        />
        {node.name}
      </summary>
      <div className="ml-4 border-l border-line pl-1">
        {indexUrl && (
          <Link
            href={indexUrl}
            className="block rounded-md border-l-2 border-transparent px-3 py-1.5 text-sm text-muted transition-colors hover:text-white"
          >
            Ver todo
          </Link>
        )}
        <SectionNav nodes={node.children} currentUrl={currentUrl} />
      </div>
    </details>
  );
}

function contains(node: PageTree.Node, url: string): boolean {
  if (node.type === 'page') return node.url === url;
  return node.type === 'folder' && node.children.some((child) => contains(child, url));
}
