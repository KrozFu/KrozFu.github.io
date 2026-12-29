import { readFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { ImageResponse } from 'takumi-js/response';
import { lockup, taglineTop } from '@/components/brand/lockup-geometry';
import { getEntries, type Entry } from '@/lib/content';
import { designedPages, designedPaths, designedSlugs } from '@/lib/designed-pages';
import { contentImage } from '@/lib/metadata';
import { sections } from '@/lib/site';
import { brandColors, brandTagline } from '@/styles/brand.generated';

export const dynamic = 'force-static';
export const dynamicParams = false;

const size = { width: 1200, height: 630 };

/** Units of the lockup to pixels: the shield is 120 px high. */
const px = (units: number) => (units * 120) / lockup.height;

interface ShareImage {
  title: string;
  label?: string;
  /** Photo of a designed page. Content pages have none, which keeps their files small. */
  background?: string;
}

/** `/og/writeups.png` -> what it shows */
function shareImages(): Map<string, ShareImage> {
  return new Map([
    ...designedPaths.map((page): [string, ShareImage] => [contentImage(designedSlugs(page)), designedPages[page]]),
    ...getEntries().map((entry): [string, ShareImage] => [
      contentImage(entry.slugs),
      { title: entry.title, label: entryLabel(entry) },
    ]),
  ]);
}

function entryLabel({ section, platform }: Entry): string {
  const name = sections.find(({ id }) => id === section)?.title ?? '';
  return section === 'writeups' && platform ? `${name} / ${platform}` : name;
}

export function generateStaticParams() {
  return [...shareImages().keys()].map((image) => ({ slug: image.split('/').slice(2) }));
}

const file = (name: string) => readFile(path.join(process.cwd(), name));
const dataUri = async (name: string, type: string) => `data:${type};base64,${(await file(name)).toString('base64')}`;

const assets = Promise.all([
  file('src/fonts/SpaceGrotesk.woff2'),
  dataUri('public/brand/logo/krozfu-isotype-color.svg', 'image/svg+xml'),
  dataUri('public/brand/logo/krozfu-wordmark-white.svg', 'image/svg+xml'),
]);

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string[] }> }) {
  const image = shareImages().get(`/og/${(await params).slug.join('/')}`);
  if (!image) return new Response(null, { status: 404 });

  const [font, isotype, wordmark] = await assets;
  const { title, label, background } = image;
  const photo = background && (await dataUri(`public/brand/backgrounds/${background}-1280.webp`, 'image/webp'));
  const fontSize = title.length > 60 ? 56 : title.length > 30 ? 68 : 88;

  const rendered = new ImageResponse(
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        width: '100%',
        height: '100%',
        padding: 72,
        backgroundColor: brandColors.ink,
        color: brandColors.white,
        fontFamily: 'Space Grotesk',
      }}
    >
      {photo ? (
        <img
          src={photo}
          width={size.width}
          height={675}
          alt=""
          style={{ position: 'absolute', top: 0, left: 0, width: size.width, height: 675 }}
        />
      ) : (
        <svg width={420} height={378} viewBox="0 0 300 270" style={{ position: 'absolute', right: 0, bottom: 0 }}>
          <path d="M0 270 L270 0 H300 V38 L68 270 Z" fill={brandColors.lime} />
        </svg>
      )}
      {photo && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: size.width,
            height: size.height,
            backgroundImage: `linear-gradient(90deg, ${brandColors.ink} 15%, ${brandColors.ink}00 75%)`,
          }}
        />
      )}

      {/* `relative` keeps the text above the photo */}
      <div style={{ display: 'flex', flexDirection: 'column', position: 'relative', width: photo ? 700 : 1000 }}>
        {label && (
          <div style={{ display: 'flex', marginBottom: 24, color: brandColors.lime, fontSize: 28, fontWeight: 500 }}>{label}</div>
        )}
        <div style={{ display: 'flex', fontSize, fontWeight: 700, lineHeight: 1.12 }}>{title}</div>
      </div>

      <div style={{ display: 'flex', position: 'relative', width: px(lockup.width), height: px(lockup.height) }}>
        <img src={isotype} width={px(lockup.shieldWidth)} height={px(lockup.height)} alt="" />
        <img
          src={wordmark}
          width={px(lockup.wordmark.width)}
          height={px(lockup.wordmark.height)}
          alt=""
          style={{ position: 'absolute', left: px(lockup.wordmark.left), top: px(lockup.wordmark.top) }}
        />
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            position: 'absolute',
            // Centered without the tracking of the last letter
            left: px(lockup.tagline.center + lockup.tagline.letterSpacing / 2) - 200,
            top: px(taglineTop),
            width: 400,
            // A space, without tracking
            gap: px(0.253 * lockup.tagline.fontSize),
            color: brandColors.lime,
            fontSize: px(lockup.tagline.fontSize),
            fontWeight: 500,
            letterSpacing: px(lockup.tagline.letterSpacing),
            lineHeight: 1,
          }}
        >
          {brandTagline.split(' ').map((word, index) => (
            <span key={index}>{word}</span>
          ))}
        </div>
      </div>
    </div>,
    { ...size, format: 'png', fonts: [{ name: 'Space Grotesk', data: font }] },
  );
  await rendered.ready;

  const png = await sharp(Buffer.from(await rendered.arrayBuffer())).png({ palette: true, quality: 90, effort: 7 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'content-type': 'image/png' } });
}
