import { githubGet, userPath } from '../../../lib/github-server';
import type { PublicRepo, ActivityEvent } from '../../../lib/repositories';
export async function GET() {
  try {
    const [account, initial, events] = await Promise.all([
      githubGet<{ public_repos: number }>(userPath),
      githubGet<PublicRepo[]>(`${userPath}/repos?type=owner&sort=updated&per_page=100`),
      githubGet<ActivityEvent[]>(`${userPath}/events/public?per_page=8`).catch(() => []),
    ]);
    const pages = await Promise.all(
      Array.from(
        { length: Math.min(9, Math.max(0, Math.ceil(account.public_repos / 100) - 1)) },
        (_, i) =>
          githubGet<PublicRepo[]>(
            `${userPath}/repos?type=owner&sort=updated&per_page=100&page=${i + 2}`,
          ),
      ),
    );
    const seen = new Set<string>();
    const repos = initial
      .concat(...pages)
      .filter((repo) => repo.visibility === 'public' && !seen.has(repo.name) && seen.add(repo.name));
    const languages: Record<string, number> = {};
    for (const repo of repos)
      if (repo.language) languages[repo.language] = (languages[repo.language] ?? 0) + 1;
    return Response.json(
      {
        publicRepos: account.public_repos,
        complete: repos.length === account.public_repos,
        stars: repos.reduce((sum, repo) => sum + repo.stargazers_count, 0),
        forks: repos.reduce((sum, repo) => sum + repo.forks_count, 0),
        languages,
        repos: repos.map(
          ({
            name,
            html_url,
            description,
            language,
            stargazers_count,
            forks_count,
            open_issues_count,
            updated_at,
            default_branch,
            clone_url,
            license,
            visibility,
          }) => ({
            name,
            html_url,
            description,
            language,
            stargazers_count,
            forks_count,
            open_issues_count,
            updated_at,
            default_branch,
            clone_url,
            license,
            visibility,
          }),
        ),
        events: events.map(({ id, type, repo, created_at }) => ({
          id,
          type,
          repo: { name: repo.name },
          created_at,
        })),
      },
      { headers: { 'Cache-Control': 'public, s-maxage=900, stale-while-revalidate=900' } },
    );
  } catch {
    return Response.json({ error: 'GitHub activity is unavailable.' }, { status: 503 });
  }
}
