import type { MetadataRoute } from 'next';
import { profile } from '../lib/content';
import { projects } from '../lib/projects';
import { domains } from '../lib/domains';
import { articles } from '../lib/articles';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/about',
    '/domains',
    ...domains.map((domain) => `/domains/${domain.id}`),
    '/projects',
    '/skills',
    '/analytics-studio',
    '/terminal',
    '/experience',
    '/lab',
    '/lab/computer-vision',
    '/lab/algorithms',
    '/blog',
    '/resume',
    '/recruiter',
    '/contact',
    '/privacy',
    ...projects.map((p) => `/projects/${p.slug}`),
    ...articles.map((p) => `/blog/${p.slug}`),
  ].map((p) => ({ url: profile.site + p }));
}
