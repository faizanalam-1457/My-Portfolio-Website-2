'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Search, Braces } from 'lucide-react';
import { skills } from '../lib/content';
import { projects } from '../lib/projects';
import { ProjectCard } from './project-card';
import { skillDescriptions } from '../lib/skill-descriptions';

export function Filters({
  mode,
  initialQuery = '',
}: {
  mode: 'projects' | 'skills';
  initialQuery?: string;
}) {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState(initialQuery);
  const isProject = mode === 'projects';
  const categories = isProject
    ? ['Generative AI', 'RAG', 'Computer Vision', 'Full-Stack Development']
    : Object.keys(skills);
  const visible = projects.filter(
    (project) => filter === 'All' || project.categories.some((category) => category === filter),
  );
  const matching = Object.entries(skills)
    .filter(([group]) => filter === 'All' || filter === group)
    .map(
      ([group, list]) =>
        [group, list.filter((s) => s.toLowerCase().includes(query.trim().toLowerCase()))] as const,
    )
    .filter(([, list]) => list.length);
  return (
    <div>
      <div className="filter-row" aria-label={isProject ? 'Project categories' : 'Skill categories'}>
        {['All', ...categories].map((group) => (
          <button
            key={group}
            type="button"
            className="chip"
            aria-pressed={filter === group}
            onClick={() => setFilter(group)}
          >
            {group}
          </button>
        ))}
        {!isProject && (
          <label className="search-field">
            <Search size={16} />
            <span className="sr-only">Search skills</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search skills"
            />
          </label>
        )}
      </div>
      {isProject ? (
        <div className="project-grid">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="skill-grid">
          {matching.map(([group, list]) => (
            <article className="panel" key={group}>
              <h3>
                <Braces size={18} /> {group}
              </h3>
              <div className="skill-list">
                {list.map((s) => {
                  const linked = projects.filter((p) => p.tags.some((tag) => tag === s));
                  return (
                    <details key={s} className="skill-detail">
                      <summary title={skillDescriptions[s]}>{s}</summary>
                      <p>{skillDescriptions[s]}</p>
                      {linked.length > 0 && (
                        <p>
                          {linked.map((p) => (
                            <Link key={p.slug} href={`/projects/${p.slug}`}>
                              {p.name}
                            </Link>
                          ))}
                        </p>
                      )}
                    </details>
                  );
                })}
              </div>
            </article>
          ))}
          {matching.length === 0 && <p>No skills match your search.</p>}
        </div>
      )}
    </div>
  );
}
