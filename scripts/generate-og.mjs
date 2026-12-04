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

  <!-- Emblem -->
  <g transform="translate(90, 120) scale(2.1)">
    <circle cx="32" cy="32" r="26" fill="none" stroke="#FFFFFF" stroke-width="3.5" />
    <circle cx="32" cy="32" r="19.5" fill="none" stroke="#60A5FA" stroke-width="1.4" stroke-dasharray="3 3" />
    <g fill="#60A5FA">
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" />
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" transform="rotate(45 32 32)" />
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" transform="rotate(90 32 32)" />
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" transform="rotate(135 32 32)" />
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" transform="rotate(180 32 32)" />
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" transform="rotate(225 32 32)" />
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" transform="rotate(270 32 32)" />
      <path d="M32 23 C33 16 37 12 42 12 C37 15 35 19 35 24 Z" transform="rotate(315 32 32)" />
    </g>
    <circle cx="32" cy="32" r="7.5" fill="#FFFFFF" />
    <circle cx="32" cy="32" r="3" fill="#0B2545" />
  </g>

  <text x="260" y="165" font-family="sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="#93C5FD">BEKASI · JABODETABEK</text>
  <text x="260" y="230" font-family="sans-serif" font-size="52" font-weight="800" fill="#FFFFFF">CV. SURYA TERANG SEJAHTERA</text>
  <text x="90" y="340" font-family="sans-serif" font-size="32" font-weight="600" fill="#E2E8F0">Fabrikasi Wet Scrubber, Dust Collector,</text>
  <text x="90" y="385" font-family="sans-serif" font-size="32" font-weight="600" fill="#E2E8F0">Centrifugal Fan &amp; Balancing Impeller On-Site</text>

  <rect x="90" y="455" width="1020" height="1" fill="rgba(255,255,255,0.2)"/>
  <text x="90" y="515" font-family="sans-serif" font-size="24" font-weight="600" fill="#93C5FD">WhatsApp / Tel: 0812-8080-6155  ·  0857-1859-7278</text>
  <text x="90" y="555" font-family="sans-serif" font-size="22" fill="#CBD5E1">suryaterangsejahtera@gmail.com  ·  Cimuning, Mustika Jaya, Kota Bekasi</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png({ compressionLevel: 9 })
  .toFile(path.resolve('public/og-image.png'));

console.log('Generated public/og-image.png');
