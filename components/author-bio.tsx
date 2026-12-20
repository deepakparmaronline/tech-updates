import { SITE_AUTHOR } from '@/lib/author';

export function AuthorBio() {
  return (
    <aside className="author-bio" aria-label="About the author">
      <p className="eyebrow">About the author</p>
      <h2><a href={SITE_AUTHOR.href} rel="author">{SITE_AUTHOR.name}</a></h2>
      <p>{SITE_AUTHOR.shortBio}</p>
      <div className="author-links">
        <a href={SITE_AUTHOR.href} rel="author">View author profile</a>
        <a href={SITE_AUTHOR.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </aside>
  );
}
