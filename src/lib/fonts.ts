import localFont from 'next/font/local';

export const sans = localFont({
  src: '../fonts/SpaceGrotesk.woff2',
  variable: '--font-space-grotesk',
  weight: '300 700',
  display: 'swap',
});

export const mono = localFont({
  src: '../fonts/JetBrainsMono.woff2',
  variable: '--font-jetbrains-mono',
  weight: '100 800',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
  fallback: ['ui-monospace', 'monospace'],
});
