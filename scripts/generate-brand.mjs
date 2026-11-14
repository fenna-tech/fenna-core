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

/** Standalone mark, transparent background, generous icon safe area. */
const mark = (color, size) =>
  `${svgOpen("0 0 100 100", size)}${strokes(color)}</svg>`;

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
    dir: "apps/web",
    name: "fenna.tech",
    shortName: "fenna",
    description:
      "Thoughtful software for people who care for people. Built with calm design and practical purpose.",
    og: { title: "fenna.tech", tagline: "Quiet tools for real-world care." },
  },
  {
    dir: "apps/portal",
    name: "fenna.tech apps",
    shortName: "fenna apps",
    description:
      "Software from fenna.tech — practical tools for clinics, caregivers, and the people they support.",
    og: {
      title: "apps.fenna.tech",
      tagline: "Software we've grown — starting with DDAGMA.",
    },
  },
];

console.log("brand source →");
await write("brand/fenna-mark.svg", mark(FOREST));
await write("brand/fenna-mark-cream.svg", mark(CREAM));
await write("brand/fenna-mark-moss.svg", mark(MOSS));
await write("brand/fenna-tile.svg", tile());
await write("brand/fenna-mark.png", await toPng(mark(FOREST), 1024));
await write("brand/fenna-tile.png", await toPng(tile(), 1024));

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
    `${app.og.title} — ${app.og.tagline}`,
  );
}

// Preview sheet so the set can be eyeballed without opening every file
{
  console.log("\npreview →");
  const font = "Avenir Next, Futura, Helvetica Neue, Arial, sans-serif";
  const label = (x, y, t) =>
    `<text x="${x}" y="${y}" font-family="${font}" font-size="15" font-weight="500" fill="${FOREST}" opacity="0.55">${t}</text>`;

  const header = `<svg xmlns="http://www.w3.org/2000/svg" width="860" height="430" viewBox="0 0 860 430">
    <rect width="860" height="430" fill="#FFFFFF"/>
    <rect x="0" y="0" width="860" height="120" fill="${CREAM}"/>
    <g transform="translate(40 18) scale(0.84)">${strokes(FOREST)}</g>
    <text x="150" y="62" font-family="${font}" font-size="34" font-weight="600" fill="${FOREST}">fenna.tech</text>
    <text x="150" y="90" font-family="${font}" font-size="17" fill="${MOSS}">fern-frond f · monoline mark</text>
    ${label(40, 160, "Mark")}
    ${label(190, 160, "Tile")}
    ${label(340, 160, "Reverse")}
    ${label(40, 320, "Favicon · 48 / 32 / 24 / 16")}
    ${label(500, 160, "Palette")}
    <g font-family="${font}" font-size="13" fill="${FOREST}">
      <rect x="500" y="175" width="46" height="46" rx="8" fill="${FOREST}"/>
      <text x="556" y="196">Forest</text><text x="556" y="213" opacity="0.5">#1F3D2B</text>
      <rect x="500" y="231" width="46" height="46" rx="8" fill="${MOSS}"/>
      <text x="556" y="252">Moss</text><text x="556" y="269" opacity="0.5">#5F8F6B</text>
      <rect x="500" y="287" width="46" height="46" rx="8" fill="${CREAM}" stroke="${FOREST}" stroke-opacity="0.15"/>
      <text x="556" y="308">Cream</text><text x="556" y="325" opacity="0.5">#F4F1EA</text>
    </g>
  </svg>`;

  const composites = [
    { input: await toPng(mark(FOREST), 110), left: 40, top: 175 },
    { input: await toPng(tile(110), 110), left: 190, top: 175 },
    { input: await toPng(tile(110, { radius: 0.5 }), 110), left: 340, top: 175 },
  ];
  let x = 40;
  for (const s of [48, 32, 24, 16]) {
    composites.push({
      input: await toPng(markTight(FOREST), s),
      left: x,
      top: 340 + (48 - s),
    });
    x += s + 20;
  }

  await write(
    "brand/preview.png",
    await sharp(Buffer.from(header), { density: 144 })
      .resize(860, 430)
      .composite(
        await Promise.all(
          composites.map(async (c) => ({
            ...c,
            left: c.left,
            top: c.top,
          })),
        ),
      )
      .png()
      .toBuffer(),
  );
}

console.log("\nDone.");
