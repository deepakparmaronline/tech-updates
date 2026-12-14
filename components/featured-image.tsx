import type { Article } from '@/lib/articles';
import { coverVariant, coverWidths } from '@/lib/featured-images.mjs';

const sizes = {
  article: '(min-width: 1160px) 1120px, (max-width: 600px) calc(100vw - 28px), calc(100vw - 40px)',
  hero: '(max-width: 960px) 100vw, 540px',
  card: '(max-width: 600px) 100vw, (max-width: 960px) 50vw, 380px',
};

type Props = { article: Article; placement: keyof typeof sizes };

export function FeaturedImage({ article, placement }: Props) {
  const src = article.featuredImage;
  const responsive = article.featuredImageAlt && process.env.NODE_ENV === 'production';
  const sources = responsive
    ? [...coverWidths.map(width => `${coverVariant(src, width)} ${width}w`), `${src} 1600w`].join(', ')
    : undefined;

  return (
    <img
      className={placement === 'article' ? 'article-image' : undefined}
      src={src}
      srcSet={sources}
      sizes={sources ? sizes[placement] : undefined}
      width={1600}
      height={900}
      style={{ display: 'block', width: '100%', height: 'auto' }}
      alt={article.featuredImageAlt || article.title}
      loading={placement === 'card' ? 'lazy' : 'eager'}
    />
  );
}
