import { Search } from 'lucide-react';
import { getCategoryHref } from '@/lib/articles';
import { ThemeToggle } from './theme-toggle';
import { TopicsMenu } from './topics-menu';

const topics = [
  'AI Agents', 'AI Media', 'ChatGPT', 'Claude', 'Gemini',
  'GitHub Copilot', 'n8n', 'NotebookLM', 'Perplexity',
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="/"><span>TU</span>Tech Updates</a>
      <nav aria-label="Main">
        <a href="/">Home</a>
        <a href={getCategoryHref('AI News')}>AI News</a>
        <TopicsMenu>
          {topics.map(topic => <a key={topic} href={getCategoryHref(topic)}>{topic}</a>)}
          <a href="/#categories">All categories</a>
        </TopicsMenu>
        <a href={getCategoryHref('Alternatives')}>Alternatives</a>
      </nav>
      <a className="icon-button" aria-label="Search" href="/search/"><Search/></a>
      <ThemeToggle/>
    </header>
  );
}
