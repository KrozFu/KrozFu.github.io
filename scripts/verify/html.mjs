// Small HTML reader for generated pages (Next.js and MkDocs output). Not a general-purpose parser.

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const RAW = new Set(['script', 'style', 'textarea', 'title']);
const INLINE = new Set([
  'a', 'abbr', 'b', 'bdi', 'cite', 'code', 'del', 'em', 'font', 'i', 'ins', 'kbd', 'mark', 'q', 's', 'samp',
  'small', 'span', 'strong', 'sub', 'sup', 'time', 'u', 'var', 'wbr',
]);
const ENTITIES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', copy: '©', reg: '®', trade: '™', hellip: '…',
  mdash: '—', ndash: '–', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»', middot: '·',
  bull: '•', rarr: '→', larr: '←', times: '×', para: '¶', sect: '§', deg: '°',
};

export function decode(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, name) => {
    if (name[0] !== '#') return ENTITIES[name] ?? match;
    const code = /^#x/i.test(name) ? parseInt(name.slice(2), 16) : Number(name.slice(1));
    return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });
}

const TOKEN = /<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>|<![^>]*>|<\/([a-z][^\s>/]*)[^>]*>|<([a-z][^\s>/]*)((?:"[^"]*"|'[^']*'|[^"'>])*)>/gi;
const ATTRIBUTE = /([^\s=/"'>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;

export function parse(html) {
  const root = { tag: '#root', attrs: {}, children: [], parent: null };
  let node = root;
  let last = 0;
  const text = (value, raw = false) => {
    if (value) node.children.push({ text: raw ? value : decode(value) });
  };

  TOKEN.lastIndex = 0;
  for (let m; (m = TOKEN.exec(html)); ) {
    text(html.slice(last, m.index));
    last = TOKEN.lastIndex;
    if (m[1]) {
      const tag = m[1].toLowerCase();
      for (let open = node; open !== root; open = open.parent) {
        if (open.tag === tag) {
          node = open.parent;
          break;
        }
      }
    } else if (m[2]) {
      const tag = m[2].toLowerCase();
      const attrs = {};
      for (const [, name, a, b, c] of m[3].matchAll(ATTRIBUTE)) {
        attrs[name.toLowerCase()] ??= decode(a ?? b ?? c ?? '');
      }
      const child = { tag, attrs, children: [], parent: node };
      node.children.push(child);
      if (RAW.has(tag) && !m[3].endsWith('/')) {
        const end = new RegExp(`</${tag}\\s*>`, 'gi');
        end.lastIndex = last;
        const close = end.exec(html);
        const content = html.slice(last, close ? close.index : html.length);
        const value = tag === 'title' || tag === 'textarea' ? decode(content) : content;
        if (value) child.children.push({ text: value });
        last = TOKEN.lastIndex = close ? end.lastIndex : html.length;
      } else if (!VOID.has(tag) && !m[3].endsWith('/')) {
        node = child;
      }
    }
  }
  text(html.slice(last));
  return root;
}

export function* walk(node, skip = () => false) {
  for (const child of node.children) {
    if (child.tag && skip(child)) continue;
    yield child;
    if (child.tag) yield* walk(child, skip);
  }
}

export const find = (node, test, skip) => {
  for (const child of walk(node, skip)) if (child.tag && test(child)) return child;
  return null;
};

export const findAll = (node, test, skip) => [...walk(node, skip)].filter((n) => n.tag && test(n));

export const hasClass = (node, name) => (node.attrs.class ?? '').split(/\s+/).includes(name);

// Block boundaries become spaces, so "<td>a</td><td>b</td>" reads "a b".
export function textOf(node, skip = () => false) {
  let out = '';
  const visit = (current) => {
    for (const child of current.children) {
      if (!child.tag) out += child.text;
      else if (!skip(child)) {
        const inline = INLINE.has(child.tag);
        if (!inline) out += ' ';
        visit(child);
        if (!inline) out += ' ';
      }
    }
  };
  visit(node);
  return out;
}

export const squash = (text) => text.replace(/[\s\u00a0\u200b]+/g, ' ').trim();
