import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const output = path.join(process.cwd(), 'out');
const profileHref = '/author/deepak-parmar/';
const errors = [];
const schemas = (html) => [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  .map((match) => JSON.parse(match[1]));
const profileHtml = fs.readFileSync(path.join(output, profileHref, 'index.html'), 'utf8');
const profile = schemas(profileHtml).find((item) => item['@type'] === 'ProfilePage')?.mainEntity;

if (profile?.['@type'] !== 'Person' || profile.name !== 'Deepak Parmar' || !profile.url?.endsWith(profileHref)) {
  throw new Error('The author profile must identify Deepak Parmar as a Person.');
}
const linkedin = 'https://www.linkedin.com/in/deepakparmaronline/';
if (!profile.sameAs?.includes(linkedin) || !profileHtml.includes(`href="${linkedin}"`)) {
  errors.push('The author profile must link to the supplied LinkedIn profile.');
}

const files = fs.readdirSync('content/articles').filter((file) => file.endsWith('.md'));
for (const file of files) {
  const { data } = matter(fs.readFileSync(path.join('content/articles', file), 'utf8'));
  const slug = file.replace(/\.md$/, '').replace(/^\d{4}-\d{2}-\d{2}-/, '');
  const relative = data.category === 'Alternatives' ? slug : path.join('articles', slug);
  const html = fs.readFileSync(path.join(output, relative, 'index.html'), 'utf8');
  const author = schemas(html).find((item) => item['@type'] === 'NewsArticle')?.author;
  if (author?.['@type'] !== 'Person' || author.name !== profile.name || author.url !== profile.url || author['@id'] !== profile['@id'] || !author.sameAs?.includes(linkedin)) {
    errors.push(`${file}: article author schema must match the author profile.`);
  }
  const byline = html.match(/<div class="byline">([\s\S]*?)<\/div>/)?.[1] || '';
  const bio = html.match(/<aside class="author-bio"[^>]*>([\s\S]*?)<\/aside>/)?.[1] || '';
  for (const [label, section] of [['byline', byline], ['closing bio', bio]]) {
    if (!section.includes(profile.name) || !section.includes(`href="${profileHref}"`) || !section.includes(`href="${linkedin}"`)) {
      errors.push(`${file}: ${label} must include the linked author and LinkedIn.`);
    }
  }
  if (!html.includes(`<meta name="author" content="${profile.name}"`)) {
    errors.push(`${file}: missing author metadata.`);
  }
  if (/\bread\s+read\b/i.test(byline.replace(/<[^>]+>/g, ''))) {
    errors.push(`${file}: repeated reading-time label.`);
  }
}

const sitemap = fs.readFileSync(path.join(output, 'sitemap.xml'), 'utf8');
if (!sitemap.includes(`<loc>${profile.url}</loc>`)) errors.push('The author profile is missing from sitemap.xml.');
if (errors.length) {
  console.error(`Author validation failed:\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Verified linked bylines, closing author bios, LinkedIn links, metadata and Person schema on all ${files.length} articles, plus the author profile and sitemap.`);
