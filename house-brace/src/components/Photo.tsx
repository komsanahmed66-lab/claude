import { getImageProps } from 'next/image';
import type { CSSProperties } from 'react';
import manifest from '@/generated/images.json';
import { avifLoader } from '@/lib/image-loader';

export type ImageName = keyof typeof manifest;

type Meta = { file: string; width: number; height: number; widths: number[]; color?: string };

interface PhotoProps {
  /** File name in assets/photos or assets/logo, without extension. */
  name: ImageName;
  alt: string;
  /** Rendered width hint for the browser, as in next/image. */
  sizes: string;
  /** Above-the-fold image: load eagerly with high priority. */
  priority?: boolean;
  className?: string;
  style?: CSSProperties;
}

/**
 * Keep only the srcset entries that were generated, and describe the largest
 * one by its real width (it holds the image at natural size).
 */
function capSrcSet(srcSet: string | undefined, meta: Meta) {
  if (!srcSet) return srcSet;
  const largest = meta.widths[meta.widths.length - 1];
  return srcSet
    .split(', ')
    .map((entry) => entry.trim().split(' '))
    .filter(([, d]) => meta.widths.includes(Number(d?.replace('w', ''))))
    .map(([url, d]) => (d === `${largest}w` ? `${url} ${Math.min(largest, meta.width)}w` : `${url} ${d}`))
    .join(', ');
}

/**
 * Every image on the site goes through next/image (getImageProps) and is
 * served as AVIF, with WebP as the fallback, at the right width.
 */
export function Photo({ name, alt, sizes, priority = false, className, style }: PhotoProps) {
  const meta = manifest[name] as Meta | undefined;
  if (!meta) throw new Error(`Image "${name}" not found. Add it to assets/ and run npm run images.`);

  const common = {
    src: `/img/${meta.file}`,
    alt,
    width: meta.width,
    height: meta.height,
    sizes,
    quality: 75,
  };

  const avif = getImageProps({ ...common, loader: avifLoader }).props.srcSet;
  const { props } = getImageProps({
    ...common,
    loading: priority ? 'eager' : 'lazy',
    fetchPriority: priority ? 'high' : undefined,
    decoding: priority ? 'sync' : 'async',
  });

  const largest = meta.widths[meta.widths.length - 1];
  const { style: imgStyle, ...imgProps } = props;

  return (
    <picture>
      <source type="image/avif" srcSet={capSrcSet(avif, meta)} sizes={sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes through the next/image props */}
      <img
        {...imgProps}
        src={`/img/${meta.file}-${largest}.webp`}
        srcSet={capSrcSet(props.srcSet, meta)}
        className={className}
        style={{ ...imgStyle, ...(meta.color ? { backgroundColor: meta.color } : {}), ...style }}
      />
    </picture>
  );
}
