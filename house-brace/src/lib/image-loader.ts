// next/image loaders for the pre-built variants in public/img.
// `src` is "/img/<name>"; widths always come from image-config.json, which is
// the same list scripts/build-images.mjs generates files for.

type LoaderArgs = { src: string; width: number; quality?: number };

export default function webpLoader({ src, width }: LoaderArgs) {
  return `${src}-${width}.webp`;
}

export function avifLoader({ src, width }: LoaderArgs) {
  return `${src}-${width}.avif`;
}
