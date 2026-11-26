import type { MetadataRoute } from 'next';
import { profile, projects } from '../lib/content';
import { articles } from '../lib/articles';
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    '',
    '/about',
    '/projects',
    '/experience',
    '/lab',
    '/blog',
    '/resume',
    '/recruiter',
    '/contact',
    '/privacy',
    ...projects.map((p) => `/projects/${p.slug}`),
    ...articles.map((p) => `/blog/${p.slug}`),
  ].map((p) => ({ url: profile.site + p }));
}
