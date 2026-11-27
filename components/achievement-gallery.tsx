'use client';
import { useState } from 'react';
import { Award, BookOpen, Flag } from 'lucide-react';
import { achievements } from '../lib/content';

const kinds = [
  'Certificate',
  'Job simulation',
  'Milestone',
  'Milestone',
  'Activity',
  'Self-directed learning',
] as const;
const filters = [
  'All',
  'Certificate',
  'Job simulation',
  'Milestone',
  'Activity',
  'Self-directed learning',
] as const;
export function AchievementGallery() {
  const [active, setActive] = useState<(typeof filters)[number]>('All');
  return (
    <>
      <div className="filter-row achievement-filters" aria-label="Achievement category">
        {filters.map((filter) => (
          <button
            className="chip"
            type="button"
            key={filter}
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="achievement-grid">
        {achievements.map(([title, description], index) => {
          const kind = kinds[index];
          if (active !== 'All' && active !== kind) return null;
          const Icon =
            kind === 'Certificate'
              ? Award
              : kind === 'Self-directed learning' || kind === 'Job simulation'
                ? BookOpen
                : Flag;
          return (
            <article className="panel" key={title}>
              <Icon size={20} />
              <p className="achievement-kind">{kind}</p>
              <h3>{title}</h3>
              <p>{index === 2 ? 'Reported in the Data Analyst résumé.' : description}</p>
            </article>
          );
        })}
      </div>
    </>
  );
}
