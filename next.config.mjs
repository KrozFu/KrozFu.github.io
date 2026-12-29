import { createMDX } from 'fumadocs-mdx/next';

/** @type {import('next').NextConfig} */
const config = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: { unoptimized: true },
  // Native addon that draws the share images (src/app/og)
  serverExternalPackages: ['takumi-js', '@takumi-rs/core'],
  // src/app/global-not-found.tsx: with a root layout per language, not-found.tsx has none to use
  experimental: { globalNotFound: true },
  turbopack: { root: import.meta.dirname },
};

export default createMDX()(config);
