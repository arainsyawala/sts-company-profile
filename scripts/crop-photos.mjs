import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const srcDir = path.resolve('design/source-photos');
const webpOutDir = path.resolve('public/images/projects');
const jpgOutDir = path.resolve('design/cropped-photos');

fs.mkdirSync(webpOutDir, { recursive: true });
fs.mkdirSync(jpgOutDir, { recursive: true });

// Approximate photo boxes (x1, y1, x2, y2) on 709x1024 brochure pages
// Inset by 4px on every side to remove light-blue page background/borders
const INSET = 4;

const crops = [
  { file: '01-vacuum-press.jpg', name: 'vacuum-press', box: [87, 362, 528, 937] },
  { file: '02-screw-conveyor-control-panel.jpg', name: 'screw-conveyor', box: [40, 362, 658, 536] },
  { file: '02-screw-conveyor-control-panel.jpg', name: 'control-panel', box: [40, 597, 362, 968] },
  { file: '03-kereta-logic-pipe.jpg', name: 'kereta-logic-pipe', box: [76, 362, 507, 900] },
  { file: '04-dust-collector-centrifugal-fan.jpg', name: 'dust-collector', box: [55, 346, 370, 606] },
  { file: '04-dust-collector-centrifugal-fan.jpg', name: 'centrifugal-fan', box: [55, 658, 638, 952] },
  { file: '05-balancing-impeller-scrubber.jpg', name: 'balancing-impeller', box: [70, 158, 528, 480] },
  { file: '05-balancing-impeller-scrubber.jpg', name: 'scrubber', box: [70, 614, 624, 933] },
  { file: '06-exhaust-fan-frp-volume-damper.jpg', name: 'exhaust-fan-frp', box: [87, 181, 622, 503] },
  { file: '06-exhaust-fan-frp-volume-damper.jpg', name: 'volume-damper', box: [87, 622, 470, 921] },
  { file: '07-mesin-pengayak.jpg', name: 'mesin-pengayak', box: [47, 353, 662, 946] },
  { file: '08-impeller-sus304-mild-steel.jpg', name: 'impeller-sus304', box: [130, 380, 501, 600] },
  { file: '08-impeller-sus304-mild-steel.jpg', name: 'impeller-mild-steel', box: [126, 700, 504, 937] },
  { file: '09-automatic-conveyor-rotary-machine.jpg', name: 'automatic-conveyor', box: [53, 346, 583, 567] },
  { file: '09-automatic-conveyor-rotary-machine.jpg', name: 'rotary-machine', box: [53, 652, 582, 944] },
  { file: '10-part-machining-exhaust-grinding.jpg', name: 'part-machining', box: [38, 348, 338, 621] },
  { file: '10-part-machining-exhaust-grinding.jpg', name: 'exhaust-grinding', box: [38, 688, 662, 946] },
];

for (const item of crops) {
  const [x1, y1, x2, y2] = item.box;
  const left = x1 + INSET;
  const top = y1 + INSET;
  const width = x2 - x1 - INSET * 2;
  const height = y2 - y1 - INSET * 2;

  const pipeline = sharp(path.join(srcDir, item.file))
    .extract({ left, top, width, height })
    .resize({ width: 1000, withoutEnlargement: true });

  const webpPath = path.join(webpOutDir, `${item.name}.webp`);
  const jpgPath = path.join(jpgOutDir, `${item.name}.jpg`);

  await pipeline.clone().webp({ quality: 80 }).toFile(webpPath);
  await pipeline.clone().jpeg({ quality: 88 }).toFile(jpgPath);

  const webpSize = (fs.statSync(webpPath).size / 1024).toFixed(1);
  console.log(`${item.name}.webp -> ${width}x${height} (${webpSize} KB)`);
}
