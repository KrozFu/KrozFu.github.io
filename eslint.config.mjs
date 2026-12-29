import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  { ignores: ['.next/', 'out/', '.source/', 'site/', 'venv/', 'next-env.d.ts'] },
  ...nextVitals,
  ...nextTypescript,
  {
    // Images are served as they are: the static export has no image optimizer.
    rules: { '@next/next/no-img-element': 'off' },
  },
];

export default config;
