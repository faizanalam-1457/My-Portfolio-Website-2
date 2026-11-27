'use client';
import { useEffect, useState } from 'react';
import { GitFork, Code2, BookOpen, Copy } from 'lucide-react';
import { repositoryInfo, type PublicRepo } from '../lib/repositories';
import { CopyButton } from './site-controls';

let cache: { until: number; promise: Promise<PublicRepo[]> } | undefined;
export function loadRepositories() {
  if (cache && cache.until > Date.now()) return cache.promise;
  const promise = fetch('/api/github')
    .then(async (response) => {
      if (!response.ok) throw new Error('GitHub activity is unavailable.');
      return response.json();
    })
    .then((data) => data.repos as PublicRepo[])
    .catch((error) => {
      if (cache?.promise === promise) cache = undefined;
      throw error;
    });
  cache = { until: Date.now() + 5 * 60_000, promise };
  return promise;
}

export function RepositoryPanel({ name, compact = false }: { name?: string; compact?: boolean }) {
  const details = repositoryInfo(name);
  const [open, setOpen] = useState(false);
  const [live, setLive] = useState<PublicRepo>();
  const [status, setStatus] = useState('');
  const [copy, setCopy] = useState('');
  useEffect(() => {
    if ((!open && !compact) || !name) return;
    let active = true;
    loadRepositories()
      .then((repos) => {
        if (!active) return;
        setLive(repos.find((repo) => repo.name === name));
        setStatus('Loaded');
      })
      .catch(() => {
        if (active) setStatus('GitHub metadata is currently unavailable.');
      });
    return () => {
      active = false;
    };
  }, [open, name, compact]);
  if (!details)
    return compact ? (
      <p className="repo-pending">Fork unavailable · public repository pending verification</p>
    ) : (
      <section className="panel">
        <h2>Repository and forking</h2>
        <p>
          A public repository has yet to be verified for this project. Source, clone, and fork links will
          appear here when a matching repository is confirmed.
        </p>
      </section>
    );
  const command = `git clone ${details.clone}`;
  const actions = (
    <div className="repo-actions">
      <a href={details.url}>
        <Code2 size={15} />
        View source
      </a>
      <a href={details.fork}>
        <GitFork size={15} />
        Fork repository
      </a>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(command);
            setCopy('Clone command copied.');
          } catch {
            setCopy('Copy is unavailable. Open repository details for the command.');
          }
        }}
      >
        <Copy size={15} />
        Clone project
      </button>
      <a href={details.docs}>
        <BookOpen size={15} />
        View README
      </a>
      {copy && <small role="status">{copy}</small>}
    </div>
  );
  if (compact)
    return (
      <div className="repo-compact">
        {actions}
        {live && (
          <p className="repo-pending">
            {live.stargazers_count} stars · {live.forks_count} forks
          </p>
        )}
      </div>
    );
  return (
    <section className="panel repo-panel">
      <h2>Fork this project</h2>
      <p>Open the repository, inspect its README and create a fork through GitHub.</p>
      {actions}
      <details onToggle={(e) => setOpen(e.currentTarget.open)}>
        <summary>Repository details and setup</summary>
        <dl className="repo-details">
          <div>
            <dt>Repository</dt>
            <dd>{details.name}</dd>
          </div>
          <div>
            <dt>Owner</dt>
            <dd>{details.owner}</dd>
          </div>
          <div>
            <dt>Visibility</dt>
            <dd>Public</dd>
          </div>
          <div>
            <dt>Default branch</dt>
            <dd>{live?.default_branch || details.branch}</dd>
          </div>
          {live && (
            <>
              {live.description && (
                <div>
                  <dt>Description</dt>
                  <dd>{live.description}</dd>
                </div>
              )}
              {live.language && (
                <div>
                  <dt>Primary language</dt>
                  <dd>{live.language}</dd>
                </div>
              )}
              <div>
                <dt>GitHub statistics</dt>
                <dd>
                  {live.stargazers_count} stars · {live.forks_count} forks · {live.open_issues_count}{' '}
                  open issues
                </dd>
              </div>
              <div>
                <dt>Last updated</dt>
                <dd>{live.updated_at.slice(0, 10)}</dd>
              </div>
            </>
          )}
          <div>
            <dt>License</dt>
            <dd>
              {live?.license?.spdx_id && live.license.spdx_id !== 'NOASSERTION'
                ? live.license.spdx_id
                : 'No license verified. Check repository terms before reuse.'}
            </dd>
          </div>
        </dl>
        {!live && (
          <p aria-live="polite">
            {status === 'Loaded'
              ? 'Repository metadata is not in the current public listing.'
              : status || 'Loading GitHub metadata…'}
          </p>
        )}
        <pre className="clone-command" tabIndex={0}>
          <code>{command}</code>
        </pre>
        <CopyButton text={command}>Copy command</CopyButton>
        <h3>Project setup</h3>
        <p>{details.setup}</p>
      </details>
    </section>
  );
}
