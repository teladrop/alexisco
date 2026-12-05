import sharp from 'sharp';
import { readFileSync, writeFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const src = resolve(__dirname, '../public/alexisco/logo.png');
const dst = resolve(__dirname, '../public/alexisco/logo.png');

const imgW = 1254;
const imgH = 1254;
const paddingBottom = 220;   // extra space below emblem for text
const totalH = imgH + paddingBottom;

// SVG text layer — same canvas size as final image
// Text sits in the padded area below the original emblem
const textSvg = `
<svg width="${imgW}" height="${totalH}" xmlns="http://www.w3.org/2000/svg">
  <!-- white background for the new bottom area -->
  <rect x="0" y="${imgH}" width="${imgW}" height="${paddingBottom}" fill="white"/>

  <defs>
    <linearGradient id="textGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%"   stop-color="#0033cc"/>
      <stop offset="50%"  stop-color="#0099ff"/>
      <stop offset="100%" stop-color="#0033cc"/>
    </linearGradient>
  </defs>

  <text
    x="${imgW / 2}"
    y="${imgH + 160}"
    text-anchor="middle"
    font-family="Georgia, 'Times New Roman', serif"
    font-size="148"
    font-weight="bold"
    letter-spacing="18"
    fill="url(#textGrad)"
  >ALEXIS &amp; CO</text>
</svg>
`;

// 1. Extend canvas downward
const extended = await sharp(src)
  .extend({ bottom: paddingBottom, top: 0, left: 0, right: 0, background: { r: 255, g: 255, b: 255, alpha: 1 } })
  .toBuffer();

// 2. Composite the SVG text on top
const result = await sharp(extended)
  .composite([{ input: Buffer.from(textSvg), top: 0, left: 0 }])
  .png()
  .toBuffer();

writeFileSync(dst, result);
console.log('Done — logo.png updated with "ALEXIS & CO" text.');
