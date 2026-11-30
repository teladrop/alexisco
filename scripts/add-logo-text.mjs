import sharp from 'sharp';
import { writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = resolve(__dirname, '../public/alexisco/logo_emblem_clean.png');
const dst = resolve(__dirname, '../public/alexisco/logo.png');

// ── 1. Trim all transparent edges tightly ─────────────────────────────────
const trimmedBuf = await sharp(src)
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 10 })
  .png()
  .toBuffer();

const { width: tW, height: tH } = await sharp(trimmedBuf).metadata();
console.log(`Trimmed emblem: ${tW}×${tH}`);

// ── 2. Scale emblem to target width ───────────────────────────────────────
const EMBLEM_W = 1000;
const EMBLEM_H = Math.round(tH * (EMBLEM_W / tW));

const emblemBuf = await sharp(trimmedBuf)
  .resize(EMBLEM_W, EMBLEM_H, { fit: 'fill', kernel: 'lanczos3' })
  .png()
  .toBuffer();

// ── 3. Measure the actual bottom of logo content (last non-transparent row) ──
const { data: embPx, info: embInfo } = await sharp(emblemBuf)
  .raw()
  .toBuffer({ resolveWithObject: true });

let contentBottom = 0;
for (let y = embInfo.height - 1; y >= 0; y--) {
  let rowHasContent = false;
  for (let x = 0; x < embInfo.width; x++) {
    const alpha = embPx[(y * embInfo.width + x) * embInfo.channels + 3];
    if (alpha > 20) { rowHasContent = true; break; }
  }
  if (rowHasContent) { contentBottom = y + 1; break; }
}
console.log(`Content bottom row: ${contentBottom} of ${EMBLEM_H}`);

// ── 4. Text metrics ───────────────────────────────────────────────────────
const FONT_SIZE    = Math.round(EMBLEM_W * 0.072);  // ~72px — proportional to emblem
const LETTER_SPC   = Math.round(FONT_SIZE * 0.22);
const GAP          = 10;                             // very tight: 10px
const TEXT_H       = Math.round(FONT_SIZE * 1.15);

// Canvas = emblem width × (content bottom + gap + text block)
const CANVAS_W = EMBLEM_W;
const CANVAS_H = contentBottom + GAP + TEXT_H;

// SVG text baseline
const TEXT_Y = contentBottom + GAP + Math.round(FONT_SIZE * 0.88);

// ── 5. SVG layer — transparent, gradient blues matching logo ──────────────
const svg = `<svg width="${CANVAS_W}" height="${CANVAS_H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#0d2fa3"/>
      <stop offset="45%"  stop-color="#1565e0"/>
      <stop offset="72%"  stop-color="#1a9fe8"/>
      <stop offset="100%" stop-color="#0d2fa3"/>
    </linearGradient>
  </defs>
  <text
    x="${CANVAS_W / 2}"
    y="${TEXT_Y}"
    text-anchor="middle"
    font-family="'Palatino Linotype', Palatino, 'Book Antiqua', Georgia, serif"
    font-size="${FONT_SIZE}"
    font-weight="bold"
    letter-spacing="${LETTER_SPC}"
    fill="url(#g)"
  >ALEXIS &amp; CO</text>
</svg>`;

// ── 6. Compose on fully transparent canvas ────────────────────────────────
const result = await sharp({
  create: {
    width:      CANVAS_W,
    height:     CANVAS_H,
    channels:   4,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  },
})
.composite([
  { input: emblemBuf,        left: 0, top: 0 },
  { input: Buffer.from(svg), left: 0, top: 0 },
])
.png()
.toBuffer();

writeFileSync(dst, result);

const final = await sharp(dst).metadata();
console.log(`✓  ${final.width}×${final.height}  alpha:${final.hasAlpha}  → logo.png`);
