import sharp from 'sharp';
import path from 'node:path';

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="#0B2545"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect x="0" y="0" width="12" height="630" fill="#1D5FA8"/>

  <!-- White circle backdrop for logo -->
  <circle cx="165" cy="190" r="82" fill="#FFFFFF"/>

  <text x="275" y="165" font-family="sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="#93C5FD">BEKASI · JABODETABEK</text>
  <text x="275" y="230" font-family="sans-serif" font-size="52" font-weight="800" fill="#FFFFFF">CV. SURYA TERANG SEJAHTERA</text>
  <text x="90" y="340" font-family="sans-serif" font-size="32" font-weight="600" fill="#E2E8F0">Fabrikasi Wet Scrubber, Dust Collector,</text>
  <text x="90" y="385" font-family="sans-serif" font-size="32" font-weight="600" fill="#E2E8F0">Centrifugal Fan &amp; Balancing Impeller On-Site</text>

  <rect x="90" y="455" width="1020" height="1" fill="rgba(255,255,255,0.2)"/>
  <text x="90" y="515" font-family="sans-serif" font-size="24" font-weight="600" fill="#93C5FD">WhatsApp / Tel: 0857-1859-7278</text>
  <text x="90" y="555" font-family="sans-serif" font-size="22" fill="#CBD5E1">suryaterangsejahtera@gmail.com  ·  Cimuning, Mustika Jaya, Kota Bekasi</text>
</svg>`;

const logoBuf = await sharp(path.resolve('public/logo.png'))
  .resize(146, 146, { fit: 'contain' })
  .png()
  .toBuffer();

await sharp(Buffer.from(svg))
  .composite([{ input: logoBuf, left: 92, top: 117 }])
  .png({ compressionLevel: 9 })
  .toFile(path.resolve('public/og-image.png'));

console.log('Generated public/og-image.png');
