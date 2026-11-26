import type { ComponentType } from 'react';
export type Article = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  published: string;
  readingMinutes: number;
  headings: { id: string; label: string }[];
  load: () => Promise<{ default: ComponentType }>;
};
// Add only owner-approved articles. Draft topics live in lib/content.ts.
export const articles: Article[] = [];
