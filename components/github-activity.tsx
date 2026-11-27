'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { profile } from '../lib/content';
import { repositories, type PublicRepo, type ActivityEvent } from '../lib/repositories';
type Activity = {
  publicRepos: number;
  complete: boolean;
  stars: number;
  forks: number;
  languages: Record<string, number>;
  repos: PublicRepo[];
  events: ActivityEvent[];
};

export function GitHubActivity() {
  const [data, setData] = useState<Activity>();
  const [state, setState] = useState('Public activity loads when visible.');
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('');
  const [featured, setFeatured] = useState(false);
  const view = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!view.current) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        setState('Loading public activity…');
        fetch('/api/github', { signal: controller.signal })
          .then(async (response) => {
            if (!response.ok) throw new Error();
            setData(await response.json());
          })
          .catch(() => {
            if (!controller.signal.aborted) setState('Live GitHub data is currently unavailable.');
          });
      },
      { rootMargin: '250px' },
    );
    observer.observe(view.current);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);
  const matches =
    data?.repos.filter(
      (repo) =>
        (!featured || Object.hasOwn(repositories, repo.name)) &&
        (!language || repo.language === language) &&
        `${repo.name} ${repo.description || ''}`.toLowerCase().includes(query.trim().toLowerCase()),
    ) ?? [];
  return (
    <section className="section wrap" id="github-activity" ref={view}>
      <div className="section-row">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Open source
          </p>
          <h2>On GitHub</h2>
        </div>
        <a className="button secondary" href={profile.github}>
          View GitHub <ArrowUpRight size={15} />
        </a>
      </div>
      {data ? (
        <>
          <dl className="github-totals panel">
            <div>
              <dt>Public repositories</dt>
              <dd>{data.publicRepos}</dd>
            </div>
            <div>
              <dt>{data.complete ? 'Public stars' : 'Stars in retrieved repositories'}</dt>
              <dd>{data.stars}</dd>
            </div>
            <div>
              <dt>{data.complete ? 'Public forks' : 'Forks in retrieved repositories'}</dt>
              <dd>{data.forks}</dd>
            </div>
          </dl>
          <div className="github-filters filter-row">
            <label>
              Search GitHub repositories
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <label>
              Primary language
              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="">All languages</option>
                {Object.entries(data.languages)
                  .sort((a, b) => b[1] - a[1])
                  .map(([name, count]) => (
                    <option key={name} value={name}>
                      {name} · {count}
                    </option>
                  ))}
              </select>
            </label>
            <button className="chip" aria-pressed={featured} onClick={() => setFeatured(!featured)}>
              Featured only
            </button>
          </div>
          <div className="github-grid">
            {matches.map((repo) => (
              <article className="panel" key={repo.name}>
                <h3>
                  <a href={repo.html_url}>
                    {repo.name} <ArrowUpRight size={15} />
                  </a>
                </h3>
                <p>
                  {repo.language ?? 'Language unavailable'} · Updated {repo.updated_at.slice(0, 10)}
                </p>
                <div className="repo-numbers">
                  <span>
                    <Star size={15} /> {repo.stargazers_count}
                  </span>
                  <span>
                    <GitFork size={15} /> {repo.forks_count}
                  </span>
                </div>
              </article>
            ))}
          </div>
          {!matches.length && <p role="status">No repositories match those filters.</p>}
          <details className="panel">
            <summary>Recent public events</summary>
            {data.events.length ? (
              <ul>
                {data.events.map((e) => (
                  <li key={e.id}>
                    {e.type.replace(/Event$/, '')} · {e.repo.name} · {e.created_at.slice(0, 10)}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No recent public events available.</p>
            )}
          </details>
        </>
      ) : (
        <p role="status">{state}</p>
      )}
    </section>
  );
}
