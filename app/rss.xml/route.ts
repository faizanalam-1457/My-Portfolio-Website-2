import { articles } from '../../lib/articles';
import { profile } from '../../lib/content';
const xml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export function GET() {
  const items = articles.map((a) => {
    const url = xml(`${profile.site}/blog/${a.slug}`);
    return `<item><title>${xml(a.title)}</title><description>${xml(a.summary)}</description><link>${url}</link><guid>${url}</guid><pubDate>${new Date(a.published).toUTCString()}</pubDate></item>`;
  });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Faizan Alam Research Notes</title><link>${profile.site}/blog</link><description>Notes on AI engineering and evaluation.</description>${items.join('')}</channel></rss>`,
    { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } },
  );
}
