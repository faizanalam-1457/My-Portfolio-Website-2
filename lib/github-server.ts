import { owner } from './repositories';
export async function githubGet<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'Faizan-Portfolio',
  };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const response = await fetch('https://api.github.com' + path, {
    headers,
    next: { revalidate: 900 },
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`);
  return response.json();
}
export const userPath = `/users/${owner}`;
