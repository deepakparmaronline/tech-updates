import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import sharp from 'sharp';
import { coverVariant, coverWidths } from '../lib/featured-images.mjs';

const [command, input, slug] = process.argv.slice(2);

if (command === 'prepare') {
  if (!input || !slug || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error('Usage: npm run image:prepare -- <generated-image> <article-slug>');
  }
  const source = sharp(input);
  const { width, height, format } = await source.metadata();
  if (!['png', 'webp', 'jpeg'].includes(format) || Math.abs(width / height - 16 / 9) > 0.08) {
    throw new Error('Generate a landscape 16:9 image with safe margins first.');
  }
  const bytes = await source.rotate().resize(1600, 900, { fit: 'cover' }).webp({ quality: 85 }).toBuffer();
  const url = '/images/' + slug + '.webp';
  await writeFile('public' + url, bytes, { flag: 'wx' });
  console.log('featuredImage: ' + JSON.stringify(url));
  console.log('Check the saved headline and subline, then add descriptive featuredImageAlt.');
} else if (command === 'build') {
  // Only the full-size WebP belongs in Git. The other widths are static export files.
  const directory = 'content/articles';
  let count = 0;
  for (const file of await readdir(directory)) {
    if (!file.endsWith('.md')) continue;
    const { data } = matter(await readFile(path.join(directory, file), 'utf8'));
    if (!data.featuredImageAlt) continue;
    const src = data.featuredImage;
    if (!/^\/images\/[a-z0-9-]+\.webp$/.test(src)) throw new Error('Invalid cover path in ' + file);
    const image = sharp('out' + src);
    for (const width of coverWidths) {
      const target = 'out' + coverVariant(src, width);
      await mkdir(path.dirname(target), { recursive: true });
      await image.clone().resize(width).webp({ quality: 85 }).toFile(target);
      count++;
    }
  }
  console.log('Generated ' + count + ' responsive featured image files.');
} else {
  throw new Error('Expected prepare or build');
}
