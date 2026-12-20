import type { Metadata } from 'next';
import { getAuthorUrl } from '@/lib/author';
import { notFound } from 'next/navigation';
import { ArticleDetail } from '@/components/article-detail';
import { getAllArticles, getArticle } from '@/lib/articles';
import { getArticleHref, isAlternativeArticle } from '@/lib/article-routes';

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticles().filter((article) => !isAlternativeArticle(article)).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || isAlternativeArticle(article)) return {};
  const image = { url: article.featuredImage, alt: article.featuredImageAlt || article.title };
  return {
    title: article.title,
    description: article.description,
    authors: [{ name: article.author, url: getAuthorUrl() }],
    alternates: { canonical: getArticleHref(article) },
    openGraph: { type: 'article', title: article.title, description: article.description, publishedTime: article.date, authors: [getAuthorUrl()], images: [image] },
    twitter: { card: 'summary_large_image', title: article.title, description: article.description, images: [image] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || isAlternativeArticle(article)) notFound();
  return <ArticleDetail article={article} />;
}
