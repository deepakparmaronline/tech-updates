import { getAllArticles, getCategories, getCategoryHref } from '@/lib/articles';
import { SITE_AUTHOR } from '@/lib/author';
import { getArticleHref } from '@/lib/article-routes';

const XML_HEADER = '<?xml version="1.0" encoding="UTF-8"?>';
const DEFAULT_SITE_URL = 'https://techupates.blog';

export const getSiteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/$/, '');

const escapeXml = (value: string) => value
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

const urlEntry = (url: string, lastModified?: string) => [
  '  <url>',
  `    <loc>${escapeXml(encodeURI(url))}</loc>`,
  ...(lastModified ? [`    <lastmod>${escapeXml(lastModified)}</lastmod>`] : []),
  '  </url>',
].join('\n');

export function buildSitemap() {
  const base = getSiteUrl();
  const articles = getAllArticles();
  // getAllArticles() returns newest first; preserve that order at the top.
  const urls = new Map<string, string | undefined>(
    articles.map((article) => [`${base}${getArticleHref(article)}`, article.date]),
  );

  for (const category of getCategories()) {
    urls.set(`${base}${getCategoryHref(category)}`, articles.find((article) => article.category === category)?.date);
  }

  const paths = ['/', '/search/', '/about/', '/contact/', '/editorial-policy/', '/privacy/', SITE_AUTHOR.href];
  paths.forEach((pathname, index) => {
    urls.set(`${base}${pathname}`, index === 0 ? articles[0]?.date : undefined);
  });

  const entries = [...urls].map(([url, lastModified]) => urlEntry(url, lastModified));
  const xml = `${XML_HEADER}\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;

  if (urls.size > 50_000 || Buffer.byteLength(xml, 'utf8') > 50 * 1024 * 1024) {
    throw new Error('The single sitemap exceeds the 50,000 URL or 50 MB uncompressed limit.');
  }

  return xml;
}
