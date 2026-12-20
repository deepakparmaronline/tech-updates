import type { Metadata } from 'next';
import { ArticleCard } from '@/components/article-card';
import { getAllArticles } from '@/lib/articles';
import { getAuthorSchema, getAuthorUrl, SITE_AUTHOR } from '@/lib/author';

export const metadata: Metadata = {
  title: 'Deepak Parmar | Author and SEO Specialist',
  description: SITE_AUTHOR.shortBio,
  alternates: { canonical: SITE_AUTHOR.href },
  authors: [{ name: SITE_AUTHOR.name, url: getAuthorUrl() }],
  openGraph: {
    type: 'profile',
    title: 'Deepak Parmar | Tech Updates Author',
    description: SITE_AUTHOR.shortBio,
    url: getAuthorUrl(),
    firstName: 'Deepak',
    lastName: 'Parmar',
  },
};

export default function AuthorPage() {
  const articles = getAllArticles();
  const profileSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: getAuthorUrl(),
    name: `${SITE_AUTHOR.name} | Tech Updates Author`,
    mainEntity: getAuthorSchema(),
  };

  return (
    <main className="author-page shell">
      <header className="author-profile">
        <p className="eyebrow">Tech Updates author</p>
        <h1>{SITE_AUTHOR.name}</h1>
        <p className="author-role">{SITE_AUTHOR.role}</p>
        <p className="author-location">{SITE_AUTHOR.location}</p>
        <div className="author-links">
          <a href={SITE_AUTHOR.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
        </div>
        <div className="prose">
          <h2>About Deepak</h2>
          {SITE_AUTHOR.bio.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          <h2>Areas of focus</h2>
          <ul>{SITE_AUTHOR.expertise.map((topic) => <li key={topic}>{topic}</li>)}</ul>
          <p>Read more about his professional background and published work on <a href={SITE_AUTHOR.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.</p>
        </div>
      </header>
      <section className="author-articles" aria-labelledby="author-articles-heading">
        <div className="section-heading">
          <div><p className="eyebrow">Latest writing</p><h2 id="author-articles-heading">Articles by Deepak</h2></div>
        </div>
        <div className="story-grid">
          {articles.slice(0, 12).map((article, index) => <ArticleCard key={article.slug} article={article} index={index} />)}
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }} />
    </main>
  );
}
