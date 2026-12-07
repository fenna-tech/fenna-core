/**
 * Generates the fenna.tech brand asset set from a single vector source.
 *
 * Run: node scripts/generate-brand.mjs
 */
import sharp from "sharp";
import pngToIco from "png-to-ico";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const FOREST = "#1F3D2B";
const CREAM = "#F4F1EA";
const MOSS = "#5F8F6B";

/**
 * The mark: a lowercase "f" whose terminal unfurls like a fern fiddlehead.
 * Drawn as a monoline stroke on a 100x100 grid, optically centred at (50.5, 50.5).
 */
const STEM =
  "M41 84 V38 C41 25 50 17 60 17 C68 17 73 22 73 28 C73 34 68 37 63 36 C59 35 57 32 58 28";
const BAR = "M28 50 H60";
const WEIGHT = 10.5;

const strokes = (color, weight = WEIGHT) =>
  `<g fill="none" stroke="${color}" stroke-width="${weight}" stroke-linecap="round" stroke-linejoin="round">` +
  `<path d="${STEM}"/><path d="${BAR}"/></g>`;

const svgOpen = (viewBox, size) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"` +
  (size ? ` width="${size}" height="${size}"` : "") +
  ' fill="none">';

/** Tight crop for favicons so the glyph fills the pixel grid. */
const markTight = (color, size) =>
  `${svgOpen("6.5 6.5 88 88", size)}${strokes(color)}</svg>`;

/** Rounded tile, cream mark on forest. `inset` shrinks the glyph for safe areas. */
const tile = (size, { radius = 0.22, inset = 0.78, bg = FOREST } = {}) =>
  `${svgOpen("0 0 100 100", size)}` +
  `<rect width="100" height="100" rx="${radius * 100}" fill="${bg}"/>` +
  `<g transform="translate(50 50) scale(${inset}) translate(-50 -50)">${strokes(CREAM)}</g>` +
  `</svg>`;

const toPng = (svg, size) =>
  sharp(Buffer.from(svg), { density: 384 }).resize(size, size).png().toBuffer();

async function write(relPath, data) {
  const full = join(root, relPath);
  await mkdir(dirname(full), { recursive: true });
  await writeFile(full, data);
  console.log("  ", relPath);
}

/** Social card: mark, wordmark, and a short line of copy. */
function ogSvg({ title, tagline }) {
  const font = "Avenir Next, Futura, Helvetica Neue, Arial, sans-serif";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${CREAM}"/>
  <circle cx="1080" cy="90" r="300" fill="${MOSS}" opacity="0.13"/>
  <circle cx="120" cy="560" r="210" fill="${MOSS}" opacity="0.10"/>
  <g transform="translate(96 150) scale(1.9)">${strokes(FOREST)}</g>
  <text x="300" y="290" font-family="${font}" font-size="76" font-weight="600" fill="${FOREST}">${title}</text>
  <text x="300" y="360" font-family="${font}" font-size="36" font-weight="400" fill="${MOSS}">${tagline}</text>
  <rect x="96" y="470" width="1008" height="2" fill="${FOREST}" opacity="0.15"/>
  <text x="96" y="530" font-family="${font}" font-size="26" font-weight="500" fill="${FOREST}" opacity="0.65">Thoughtful software for people who care for people.</text>
</svg>`;
}

const APPS = [
  {
    dir: ".",
    name: "fenna.tech",
    shortName: "fenna",
    description:
      "Thoughtful software for people who care for people. Built with calm design and practical purpose.",
    og: { title: "fenna.tech", tagline: "Simple software for real-world care.", alt: "fenna.tech: simple software for real-world care" },
  },
];

for (const app of APPS) {
  console.log(`\n${app.dir} →`);

  // Browser tab icons
  await write(`${app.dir}/src/app/icon.svg`, markTight(FOREST));
  await write(
    `${app.dir}/src/app/favicon.ico`,
    await pngToIco([
      await toPng(markTight(FOREST), 16),
      await toPng(markTight(FOREST), 32),
      await toPng(markTight(FOREST), 48),
    ]),
  );

  // iOS home screen — needs an opaque tile
  await write(
    `${app.dir}/src/app/apple-icon.png`,
    await toPng(tile(180, { inset: 0.66 }), 180),
  );

  // PWA / Android
  await write(
    `${app.dir}/public/icon-192.png`,
    await toPng(tile(192, { inset: 0.7 }), 192),
  );
  await write(
    `${app.dir}/public/icon-512.png`,
    await toPng(tile(512, { inset: 0.7 }), 512),
  );
  await write(`${app.dir}/public/logo.png`, await toPng(tile(), 1024));
  // Maskable icons get cropped to a circle, so keep the glyph well inside
  await write(
    `${app.dir}/public/icon-maskable-512.png`,
    await toPng(tile(512, { radius: 0, inset: 0.52 }), 512),
  );

  // Social card
  await write(
    `${app.dir}/src/app/opengraph-image.png`,
    await sharp(Buffer.from(ogSvg(app.og)), { density: 144 })
      .resize(1200, 630)
      .png({ compressionLevel: 9 })
      .toBuffer(),
  );
  await write(
    `${app.dir}/src/app/opengraph-image.alt.txt`,
    app.og.alt,
  );
}

console.log("\nDone.");
