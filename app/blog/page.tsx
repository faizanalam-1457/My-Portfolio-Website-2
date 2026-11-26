import Link from 'next/link';
import { PageIntro } from '../../components/sections';
import { BlogIndex } from '../../components/blog-index';
import { articles } from '../../lib/articles';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Research notes',
  'Planned writing on language-model reliability, AI evaluation and computer vision.',
  '/blog',
);
export default function Blog() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Writing"
        title="Research notes"
        description="Technical writing on model behavior and the engineering behind AI systems."
      />
      <BlogIndex
        entries={articles.map(({ slug, title, summary, category, published, readingMinutes }) => ({
          slug,
          title,
          summary,
          category,
          published,
          readingMinutes,
        }))}
      />
      <Link className="button secondary" href="/rss.xml">
        RSS feed
      </Link>
    </div>
  );
}
