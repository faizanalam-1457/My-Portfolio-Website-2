import Link from 'next/link';
import { notFound } from 'next/navigation';
import { articles } from '../../../lib/articles';
import { profile } from '../../../lib/content';
import { pageMeta } from '../../../lib/page-meta';
import { PageIntro } from '../../../components/sections';
import { CopyButton } from '../../../components/site-controls';
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  return article ? pageMeta(article.title, article.summary, `/blog/${slug}`) : {};
}
export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const { default: Body } = await article.load();
  const url = `${profile.site}/blog/${slug}`;
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.summary,
    datePublished: article.published,
    url,
    author: { '@type': 'Person', name: profile.name },
  };
  return (
    <article className="wrap route-body">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <PageIntro
        label={`${article.category} · ${article.readingMinutes} min`}
        title={article.title}
        description={article.summary}
      />
      <time dateTime={article.published}>{article.published}</time>
      <CopyButton text={url}>Copy share link</CopyButton>
      {article.headings.length > 0 && (
        <nav className="panel prose" aria-label="Table of contents">
          <h2>Contents</h2>
          <ul>
            {article.headings.map((h) => (
              <li key={h.id}>
                <a href={`#${h.id}`}>{h.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="panel prose">
        <Body />
      </div>
      <h2>Related articles</h2>
      {articles
        .filter((a) => a.slug !== slug && a.category === article.category)
        .map((a) => (
          <p key={a.slug}>
            <Link href={`/blog/${a.slug}`}>{a.title}</Link>
          </p>
        ))}
      <Link href="/blog">All research notes</Link>
    </article>
  );
}
