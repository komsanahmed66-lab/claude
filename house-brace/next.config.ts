import type { NextConfig } from 'next';
import imageConfig from './image-config.json';

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/`.
  output: 'export',
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Images are pre-built by scripts/build-images.mjs into public/img as
    // AVIF + WebP at exactly these widths; the loader just points at them.
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
    deviceSizes: imageConfig.deviceSizes,
    imageSizes: imageConfig.imageSizes,
    qualities: [75],
  },
  experimental: {
    // Three root layouts (en / ar / fr each set their own <html lang dir>),
    // so the 404 page is defined once at app/global-not-found.tsx.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
