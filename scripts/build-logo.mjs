import sharp from 'sharp';
import path from 'node:path';

const srcPath = path.resolve('design/source-photos/logo-original.png');

await sharp(srcPath)
  .trim()
  .resize({ width: 256, height: 256, fit: 'inside', withoutEnlargement: true })
  .png({ compressionLevel: 9 })
  .toFile(path.resolve('public/logo.png'));

await sharp(srcPath)
  .trim()
  .resize({
    width: 64,
    height: 64,
    fit: 'contain',
    background: { r: 255, g: 255, b: 255, alpha: 1 },
  })
  .flatten({ background: { r: 255, g: 255, b: 255 } })
  .png({ compressionLevel: 9 })
  .toFile(path.resolve('public/favicon.png'));

console.log('Generated public/logo.png and public/favicon.png');
