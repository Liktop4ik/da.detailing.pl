import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ARTIFACT_DIR =
  '/Users/system/.gemini/antigravity/brain/29bd1e6e-72f4-4c77-9dd6-8a185d84b55a';
const MEDIA_OUT = path.resolve('public/media');
const GALLERY_IN = path.resolve('public/gallery');
const GALLERY_OUT = path.resolve('public/gallery/opt');

const STUDIO_ASSETS = [
  { src: 'hero_studio_1798654549567.jpg', name: 'hero-studio', maxWidth: 1600, quality: 82 },
  { src: 'service_deep_1798654552911.jpg', name: 'service-deep', maxWidth: 1400, quality: 82 },
  {
    src: 'luxury_cockpit_detail_1798654603530.jpg',
    name: 'service-dry',
    maxWidth: 1400,
    quality: 82,
  },
  { src: 'demo_after_1798654540789.jpg', name: 'demo-after', maxWidth: 1400, quality: 82 },
  { src: 'demo_before_1798654666031.jpg', name: 'demo-before', maxWidth: 1400, quality: 82 },
];

const GALLERY_FILES = [
  'IMG_3288_4.jpeg',
  'IMG_3303_4.jpeg',
  'IMG_3514_5.jpeg',
  'IMG_3525_5.jpeg',
  'IMG_3558_5.jpeg',
];

const WIDTHS = [640, 960, 1400];

await fs.mkdir(MEDIA_OUT, { recursive: true });
await fs.mkdir(GALLERY_OUT, { recursive: true });

console.log('Optimizing studio campaign visuals...');
for (const asset of STUDIO_ASSETS) {
  const inputPath = path.join(ARTIFACT_DIR, asset.src);
  const webpPath = path.join(MEDIA_OUT, `${asset.name}.webp`);
  const jpgPath = path.join(MEDIA_OUT, `${asset.name}.jpg`);

  await sharp(inputPath)
    .resize({ width: asset.maxWidth, withoutEnlargement: true })
    .webp({ quality: asset.quality, effort: 5 })
    .toFile(webpPath);

  await sharp(inputPath)
    .resize({ width: asset.maxWidth, withoutEnlargement: true })
    .jpeg({ quality: asset.quality, mozjpeg: true })
    .toFile(jpgPath);

  const webpStat = await fs.stat(webpPath);
  const jpgStat = await fs.stat(jpgPath);
  console.log(
    `  ${asset.name}: webp=${Math.round(webpStat.size / 1024)}KB, jpg=${Math.round(
      jpgStat.size / 1024
    )}KB`
  );
}

console.log('Optimizing & EXIF-rotating real gallery photographs...');
for (const file of GALLERY_FILES) {
  const base = file.replace(/\.jpeg$/i, '');
  const inputPath = path.join(GALLERY_IN, file);
  const meta = await sharp(inputPath).rotate().metadata();
  const sizes = [];

  for (const w of WIDTHS) {
    const outPath = path.join(GALLERY_OUT, `${base}-${w}.webp`);
    await sharp(inputPath)
      .rotate() // Bake EXIF orientation permanently!
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 })
      .toFile(outPath);
    const st = await fs.stat(outPath);
    sizes.push(`${w}w=${Math.round(st.size / 1024)}KB`);
  }

  console.log(`  ${base} (${meta.width}x${meta.height} upright): ${sizes.join(', ')}`);
}

console.log('Done!');
