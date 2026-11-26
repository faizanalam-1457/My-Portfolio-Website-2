'use client';
import { useEffect, useState } from 'react';
import { ArrowUpRight, GitFork, Star } from 'lucide-react';
import { profile } from '../lib/content';
type Repo = {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};
type Activity = {
  publicRepos: number;
  repos: Repo[];
  events: { id: string; type: string; repo: { name: string }; created_at: string }[];
};
export function GitHubActivity() {
  const [data, setData] = useState<Activity>();
  const [state, setState] = useState('Waiting to load public activity.');
  useEffect(() => {
    const section = document.getElementById('github-activity');
    if (!section) return;
    const controller = new AbortController();
    const load = () => {
      setState('Loading public activity…');
      fetch('/api/github', { signal: controller.signal })
        .then(async (response) => {
          if (!response.ok) throw new Error();
          setData(await response.json());
        })
        .catch(() => {
          if (!controller.signal.aborted) setState('Live GitHub data is currently unavailable.');
        });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: '250px' },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);
  return (
    <section className="section wrap" id="github-activity">
      <div className="section-row">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Open source
          </p>
          <h2>On GitHub</h2>
          {data && <p>{data.publicRepos} public repositories · Recently updated work</p>}
        </div>
        <a className="button secondary" href={profile.github}>
          View GitHub <ArrowUpRight size={15} />
        </a>
      </div>
      {data ? (
        <>
          <div className="github-grid">
            {data.repos.map((repo) => (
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
