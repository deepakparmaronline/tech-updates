import { getAllArticles } from '@/lib/articles';
import { getArticleHref } from '@/lib/article-routes';
import { getSiteUrl } from '@/lib/sitemaps';

export const dynamic = 'force-static';

const xml = (value: string) => value
  .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&apos;');

export function GET() {
  const site = getSiteUrl();
  const feed = site + '/rss.xml';
  const entries = getAllArticles().slice(0, 50).map(article => {
    const link = xml(site + getArticleHref(article));
    return [
      '<item>',
      '<title>' + xml(article.title) + '</title>',
      '<link>' + link + '</link>',
      '<guid isPermaLink="true">' + link + '</guid>',
      '<description>' + xml(article.description) + '</description>',
      '<pubDate>' + new Date(article.date + 'T00:00:00Z').toUTCString() + '</pubDate>',
      '<category>' + xml(article.category) + '</category>',
      '</item>',
    ].join('\n');
  });

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    '<channel>',
    '<title>Tech Updates</title>',
    '<link>' + xml(site + '/') + '</link>',
    '<description>Practical guides and verified news about AI, search, coding and automation.</description>',
    '<language>en</language>',
    '<atom:link href="' + xml(feed) + '" rel="self" type="application/rss+xml"/>',
    ...entries,
    '</channel>',
    '</rss>',
  ].join('\n') + '\n', {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
  });
}
