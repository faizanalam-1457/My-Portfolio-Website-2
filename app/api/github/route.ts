type Repo = {
  name: string;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};
type Event = { id: string; type: string; repo: { name: string }; created_at: string };
const host = 'https://api.github.com/users/faizanalam-1457';
async function read<T>(path: string): Promise<T> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch(host + path, {
    headers,
    next: { revalidate: 900 },
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
  return response.json();
}
export async function GET() {
  try {
    const [user, repos, events] = await Promise.all([
      read<{ public_repos: number }>(''),
      read<Repo[]>('/repos?sort=updated&per_page=6'),
      read<Event[]>('/events/public?per_page=5').catch(() => []),
    ]);
    return Response.json(
      {
        publicRepos: user.public_repos,
        repos: repos.map(({ name, html_url, language, stargazers_count, forks_count, updated_at }) => ({
          name,
          html_url,
          language,
          stargazers_count,
          forks_count,
          updated_at,
        })),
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
