import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');
const originalsDir = path.join(projectRoot, 'assets-source', 'originals');
// Raster sources were archived out of public/ (they are not runtime assets).
// The optimized WebP outputs they generate MUST stay in public/.
const rasterSourceDir = path.join(projectRoot, 'assets-source', 'archive', 'unused-public');

const WEBP_QUALITY = 84;

const svgTargets = [
  'illustrations/smescloud_mba_hero_illustration.svg',
  'illustrations/business_to_cloud.svg',
  'illustrations/ccl_workflow.svg',
  'illustrations/understand-prepare-operate.svg',
  'illustrations/smescloud_opsclarity_trust.svg',
  'illustrations/smescloud-mah-hero-illustration.svg',
  'illustrations/start_your_application.svg'
];

const rasterTargets = [
  { src: 'tiles/espocrm.png', out: 'tiles/espocrm.webp', maxWidth: 900, maxHeight: 900 },
  { src: 'tiles/twentycrm.png', out: 'tiles/twentycrm.webp', maxWidth: 900, maxHeight: 900 },
  { src: 'tiles/dolibarr.png', out: 'tiles/dolibarr.webp', maxWidth: 900, maxHeight: 900 },
  { src: 'tiles/Need_an_app.png', out: 'tiles/Need_an_app.webp', maxWidth: 900, maxHeight: 900 },
  { src: 'illustrations/managed_business_application.png', out: 'illustrations/managed_business_application.webp', maxWidth: 1200, maxHeight: 1200 },
  { src: 'illustrations/managed_application_hosting.png', out: 'illustrations/managed_application_hosting.webp', maxWidth: 1200, maxHeight: 1200 },
  { src: 'illustrations/managed_kubernetes_namespaces.png', out: 'illustrations/managed_kubernetes_namespaces.webp', maxWidth: 1200, maxHeight: 1200 }
];

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function optimizeSvgToWebp(inputPath, outputPath) {
  const meta = await sharp(inputPath).metadata();
  const width = Number.isFinite(meta.width) && meta.width > 0 ? meta.width : undefined;
  const height = Number.isFinite(meta.height) && meta.height > 0 ? meta.height : undefined;

  const transform = sharp(inputPath)
    .resize(width && height ? { width, height, fit: 'inside', withoutEnlargement: true } : undefined)
    .webp({ quality: WEBP_QUALITY, effort: 6, smartSubsample: true, chromaSubsampling: '4:2:0' });

  await ensureDir(path.dirname(outputPath));
  await transform.toFile(outputPath);
}

async function optimizeRasterToWebp(inputPath, outputPath, maxWidth, maxHeight) {
  const meta = await sharp(inputPath).metadata();
  const width = Number.isFinite(meta.width) && meta.width > 0 ? meta.width : undefined;
  const height = Number.isFinite(meta.height) && meta.height > 0 ? meta.height : undefined;

  const resizeOptions = {
    width: width ? Math.min(width, maxWidth) : undefined,
    height: height ? Math.min(height, maxHeight) : undefined,
    fit: 'inside',
    withoutEnlargement: true
  };

  await ensureDir(path.dirname(outputPath));
  await sharp(inputPath)
    .resize(resizeOptions)
    .webp({ quality: WEBP_QUALITY, effort: 6, smartSubsample: true, chromaSubsampling: '4:2:0' })
    .toFile(outputPath);
}

async function optimizeFavicon(inputPath, outputPath, width) {
  await ensureDir(path.dirname(outputPath));
  await sharp(inputPath)
    .resize({ width, height: width, fit: 'cover', withoutEnlargement: true })
    .png({ quality: 88, compressionLevel: 9, adaptiveFiltering: true })
    .toFile(outputPath);
}

async function main() {
  for (const src of svgTargets) {
    const inputPath = path.join(originalsDir, src);
    const outPath = path.join(publicDir, src.replace(/\.svg$/i, '.webp'));
    const inputStat = await fs.stat(inputPath);
    if (!inputStat.isFile()) continue;
    await optimizeSvgToWebp(inputPath, outPath);
    console.log(`converted ${src} -> ${path.relative(publicDir, outPath)}`);
  }

  for (const target of rasterTargets) {
    const inputPath = path.join(rasterSourceDir, target.src);
    const outputPath = path.join(publicDir, target.out);
    try {
      await fs.access(inputPath);
    } catch {
      console.log(`skipped ${target.src} (archived source not found)`);
      continue;
    }
    await optimizeRasterToWebp(inputPath, outputPath, target.maxWidth, target.maxHeight);
    console.log(`converted ${target.src} -> ${target.out}`);
  }

  const logo256 = path.join(publicDir, 'brand/smescloud-logo-256.webp');
  await optimizeRasterToWebp(path.join(originalsDir, 'brand/smescloud-logo.png'), logo256, 256, 256);

  await optimizeFavicon(path.join(publicDir, 'brand/smescloud-logo-256.webp'), path.join(publicDir, 'brand/favicon-64.png'), 64);
  await optimizeFavicon(path.join(publicDir, 'brand/smescloud-logo-256.webp'), path.join(publicDir, 'brand/apple-touch-icon-180.png'), 180);

  console.log('optimized favicon assets');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
