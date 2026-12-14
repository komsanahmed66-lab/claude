// Builds every image the site serves, from the files in assets/.
//
//   assets/photos/*.jpg  -> public/img/<name>.<hash>-<width>.avif|webp
//   assets/logo/*.png    -> public/img/<name>.<hash>-<width>.avif|webp
//   src/generated/images.json  (natural size + placeholder colour per image)
//   public/og-image.jpg, favicon.ico, apple-touch-icon.png, icon-*.png
//
// To swap in new photography, replace a file in assets/ with one of the same
// name and rebuild. Sizes and crops adapt automatically.
//
// Runs automatically before `npm run dev` and `npm run build`. Unchanged
// sources are skipped, so repeat runs are fast.

import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const config = JSON.parse(await readFile(path.join(root, 'image-config.json'), 'utf8'));

const SOURCES = [
  { dir: 'assets/photos', exts: ['.jpg', '.jpeg', '.png', '.webp'] },
  { dir: 'assets/logo', exts: ['.png'] },
];
const OUT_DIR = path.join(root, 'public/img');
const MANIFEST = path.join(root, 'src/generated/images.json');
const CACHE = path.join(OUT_DIR, '.cache.json');

const GREEN = '#04130E';
const ALL_WIDTHS = [...new Set([...config.imageSizes, ...config.deviceSizes])].sort((a, b) => a - b);
const settingsHash = createHash('sha1')
  .update(JSON.stringify({ ALL_WIDTHS, q: config.quality, v: 3 }))
  .digest('hex');

/** Widths to emit: every configured width below the natural width, plus the
 *  first one at or above it (that file holds the image at natural size). */
function widthsFor(natural) {
  const below = ALL_WIDTHS.filter((w) => w < natural);
  const cap = ALL_WIDTHS.find((w) => w >= natural);
  return cap ? [...below, cap] : below;
}

async function listSources() {
  const files = [];
  for (const { dir, exts } of SOURCES) {
    const abs = path.join(root, dir);
    if (!existsSync(abs)) continue;
    for (const f of (await readdir(abs)).sort()) {
      if (exts.includes(path.extname(f).toLowerCase())) {
        files.push({ name: path.parse(f).name, file: path.join(abs, f) });
      }
    }
  }
  const seen = new Set();
  for (const { name, file } of files) {
    if (seen.has(name)) throw new Error(`Two source images are named "${name}" (${file}). Names must be unique.`);
    seen.add(name);
  }
  return files;
}

function toHex([r, g, b]) {
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
}

async function placeholderColour(file, hasAlpha) {
  if (hasAlpha) return null;
  const { data } = await sharp(file).resize(1, 1, { fit: 'cover' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  // Darken a touch so the placeholder sits quietly on the deep green.
  return toHex([data[0] * 0.7, data[1] * 0.7, data[2] * 0.7]);
}

async function pool(items, size, fn) {
  const queue = [...items];
  await Promise.all(
    Array.from({ length: Math.min(size, queue.length) }, async () => {
      while (queue.length) await fn(queue.shift());
    }),
  );
}

async function buildVariants(sources) {
  await mkdir(OUT_DIR, { recursive: true });
  await mkdir(path.dirname(MANIFEST), { recursive: true });
  const cache = existsSync(CACHE) ? JSON.parse(await readFile(CACHE, 'utf8')) : {};
  const nextCache = {};
  const manifest = {};
  const expectedFiles = new Set(['.cache.json']);
  let built = 0;

  await pool(sources, 4, async ({ name, file }) => {
    const st = await stat(file);
    const meta = await sharp(file).rotate().metadata();
    // .rotate() honours EXIF orientation; swap dims when the photo is rotated.
    const swap = (meta.orientation ?? 1) >= 5;
    const width = swap ? meta.height : meta.width;
    const height = swap ? meta.width : meta.height;
    const widths = widthsFor(width);
    const key = `${st.size}:${st.mtimeMs}:${settingsHash}`;
    // Content hash in the file name: safe to cache forever, and a replaced
    // photo gets a new URL so no one sees a stale copy.
    const hash =
      cache[name]?.key === key && cache[name]?.hash
        ? cache[name].hash
        : createHash('sha1').update(await readFile(file)).update(settingsHash).digest('hex').slice(0, 10);
    const base = `${name}.${hash}`;
    const outputs = widths.flatMap((w) => [`${base}-${w}.avif`, `${base}-${w}.webp`]);
    outputs.forEach((o) => expectedFiles.add(o));

    const upToDate =
      cache[name]?.key === key && outputs.every((o) => existsSync(path.join(OUT_DIR, o)));

    const colour = upToDate ? cache[name].colour : await placeholderColour(file, meta.hasAlpha);
    manifest[name] = { file: base, width, height, widths, ...(colour ? { color: colour } : {}) };
    nextCache[name] = { key, colour, hash };
    if (upToDate) return;

    for (const w of widths) {
      const img = sharp(file).rotate().resize({ width: Math.min(w, width), withoutEnlargement: true });
      await Promise.all([
        img.clone().avif({ quality: config.quality.avif, effort: 4 }).toFile(path.join(OUT_DIR, `${base}-${w}.avif`)),
        img.clone().webp({ quality: config.quality.webp, effort: 5 }).toFile(path.join(OUT_DIR, `${base}-${w}.webp`)),
      ]);
    }
    built++;
  });

  // Remove variants of images that no longer exist in assets/.
  for (const f of await readdir(OUT_DIR)) {
    if (!expectedFiles.has(f)) await rm(path.join(OUT_DIR, f));
  }

  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
  await writeFile(MANIFEST, JSON.stringify(sorted, null, 2) + '\n');
  await writeFile(CACHE, JSON.stringify(nextCache, null, 2));
  return built;
}

// ---------- Brand images: Open Graph card and icons ----------

function frameSvg(w, h, inset, opacity) {
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">` +
      `<rect x="${inset + 0.5}" y="${inset + 0.5}" width="${w - 2 * inset - 1}" height="${h - 2 * inset - 1}" ` +
      `fill="none" stroke="#FFFFFF" stroke-opacity="${opacity}" stroke-width="1"/></svg>`,
  );
}

async function buildOgImage() {
  const W = 1200;
  const H = 630;
  const logo = await sharp(path.join(root, 'assets/logo/house-brace-logo-white.png'))
    .resize({ width: 620 })
    .toBuffer({ resolveWithObject: true });
  await sharp({ create: { width: W, height: H, channels: 3, background: GREEN } })
    .composite([
      { input: frameSvg(W, H, 28, 0.32) },
      {
        input: logo.data,
        left: Math.round((W - logo.info.width) / 2),
        top: Math.round((H - logo.info.height) / 2),
      },
    ])
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(root, 'public/og-image.jpg'));
}

async function iconPng(size, { padding = 0.16 } = {}) {
  const inner = Math.round(size * (1 - padding * 2));
  const mono = await sharp(path.join(root, 'assets/logo/house-brace-monogram-white.png'))
    .trim()
    .resize({ width: inner, height: inner, fit: 'inside' })
    .toBuffer({ resolveWithObject: true });
  return sharp({ create: { width: size, height: size, channels: 4, background: GREEN } })
    .composite([
      {
        input: mono.data,
        left: Math.round((size - mono.info.width) / 2),
        top: Math.round((size - mono.info.height) / 2),
      },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/** Minimal .ico writer: PNG-compressed entries, supported by all current browsers. */
function ico(entries) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  const dir = Buffer.alloc(16 * entries.length);
  let offset = 6 + dir.length;
  entries.forEach(({ size, png }, i) => {
    const o = i * 16;
    dir.writeUInt8(size >= 256 ? 0 : size, o);
    dir.writeUInt8(size >= 256 ? 0 : size, o + 1);
    dir.writeUInt8(0, o + 2);
    dir.writeUInt8(0, o + 3);
    dir.writeUInt16LE(1, o + 4);
    dir.writeUInt16LE(32, o + 6);
    dir.writeUInt32LE(png.length, o + 8);
    dir.writeUInt32LE(offset, o + 12);
    offset += png.length;
  });
  return Buffer.concat([header, dir, ...entries.map((e) => e.png)]);
}

async function buildIcons() {
  const pub = path.join(root, 'public');
  const icoEntries = [];
  for (const size of [16, 32, 48]) {
    icoEntries.push({ size, png: await iconPng(size, { padding: 0.06 }) });
  }
  await writeFile(path.join(pub, 'favicon.ico'), ico(icoEntries));
  await writeFile(path.join(pub, 'icon-192.png'), await iconPng(192));
  await writeFile(path.join(pub, 'icon-512.png'), await iconPng(512));
  await writeFile(path.join(pub, 'apple-touch-icon.png'), await iconPng(180));
}

const t0 = Date.now();
const sources = await listSources();
const built = await buildVariants(sources);
await buildOgImage();
await buildIcons();
console.log(
  `images: ${sources.length} sources, ${built} rebuilt, ${sources.length - built} cached (${((Date.now() - t0) / 1000).toFixed(1)}s)`,
);
