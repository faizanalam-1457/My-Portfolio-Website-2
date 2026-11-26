'use client';
import { useState } from 'react';
import Link from 'next/link';
import { topics } from '../lib/content';
import type { Article } from '../lib/articles';
type Listing = Omit<Article, 'load' | 'headings'>;
export function BlogIndex({ entries }: { entries: Listing[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const search = query.trim().toLowerCase();
  const matching = entries.filter(
    (a) =>
      (category === 'All' || category === a.category) &&
      [a.title, a.summary].some((v) => v.toLowerCase().includes(search)),
  );
  const draftTopics = topics.filter((topic) => topic.toLowerCase().includes(search));
  return (
    <>
      <div className="filter-row">
        <label className="search-field">
          <span className="sr-only">Search research notes</span>
          <input
            type="search"
            placeholder="Search research notes"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        {Array.from(new Set(['All', ...entries.map((a) => a.category)])).map((c) => (
          <button key={c} className="chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
            {c}
          </button>
        ))}
      </div>
      {entries.length > 0 ? (
        <div className="blog-grid">
          {matching.map((a) => (
            <article className="panel" key={a.slug}>
              <p className="eyebrow">
                {a.category} · {a.readingMinutes} min
              </p>
              <h2>
                <Link href={`/blog/${a.slug}`}>{a.title}</Link>
              </h2>
              <p>{a.summary}</p>
            </article>
          ))}
          {!matching.length && <p>No published notes match.</p>}
        </div>
      ) : (
        <p>No published notes yet.</p>
      )}
      <section className="panel prose">
        <h2>Planned topics</h2>
        {draftTopics.length ? (
          <ul>
            {draftTopics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        ) : (
          <p>No planned topics match.</p>
        )}
      </section>
    </>
  );
}
