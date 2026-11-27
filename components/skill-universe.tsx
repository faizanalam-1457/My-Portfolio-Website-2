'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Minus, Plus, RotateCcw, Search } from 'lucide-react';
import { domains, type DomainId } from '../lib/domains';
import { skills } from '../lib/content';
import { skillDescriptions } from '../lib/skill-descriptions';
import { projects } from '../lib/projects';
import { DomainIcon } from './career';
const additional: Record<string, string> = {
  'Power BI': 'Build semantic models, interactive reports, and measures for business intelligence.',
  'Power Query': 'Create repeatable data extraction, cleaning, and transformation steps.',
  DAX: 'Define Power BI measures that respond to the current filter context.',
  'Microsoft SQL Server': 'Relational database tooling used for the sales transformations.',
  'Microsoft Excel': 'Prepare and inspect tabular records and source datasets.',
  Tableau: 'Visual analytics and dashboarding listed in the Data Analyst résumé.',
  Plotly: 'Interactive chart definitions for data exploration in Python and JavaScript.',
  'Data Modeling': 'Define data grain, relationships, and measures for reliable reporting.',
  'Node.js': 'Run the server-side JavaScript runtime used in MERN applications.',
  'Express.js': 'Define middleware and HTTP routes for application services.',
  'JWT Authentication':
    'Exchange signed claims for identity verification in authenticated application flows.',
  MongoDB: 'Store JSON-like document records for application persistence.',
  'DeBERTa-v3': 'Cross-encoder used for evidence comparison in VeriAI.',
  pyttsx3: 'Python text-to-speech library using the available device speech engine.',
  gTTS: 'Python interface for generating speech from text with Google Text-to-Speech.',
};
const orbit = domains.map((domain, index) => {
  const angle = (Math.PI * 2 * index) / domains.length - Math.PI / 2;
  return { domain, x: 50 + 35 * Math.cos(angle), y: 50 + 33 * Math.sin(angle) };
});
const all = Array.from(
  new Set([...domains.flatMap((domain) => domain.skills), ...Object.values(skills).flat()]),
).sort();
export function SkillUniverse({ initial = '' }: { initial?: string }) {
  const [query, setQuery] = useState(initial);
  const [cluster, setCluster] = useState<DomainId | ''>('');
  const [selected, setSelected] = useState(initial || '');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);
  const picked = domains.find((domain) => domain.id === cluster);
  const visible: string[] = (picked ? Array.from(picked.skills) : all).filter((skill) =>
    skill.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const valid = visible.includes(selected) ? selected : visible[0];
  const related = projects.filter((project) => valid && project.tags.includes(valid));
  return (
    <div className="skills-universe">
      <section className="panel skill-graph-panel">
        <div className="skill-map-tools">
          <h2>Technical constellation</h2>
          <div className="actions">
            <button
              className="icon-button"
              aria-label="Zoom out"
              disabled={zoom <= 0.8}
              onClick={() => setZoom(Math.max(0.8, zoom - 0.2))}
            >
              <Minus size={17} />
            </button>
            <button
              className="icon-button"
              aria-label="Zoom in"
              disabled={zoom >= 1.8}
              onClick={() => setZoom(Math.min(1.8, zoom + 0.2))}
            >
              <Plus size={17} />
            </button>
            <button
              className="icon-button"
              aria-label="Reset graph view"
              onClick={() => {
                setPan({ x: 0, y: 0 });
                setZoom(1);
              }}
            >
              <RotateCcw size={17} />
            </button>
          </div>
        </div>
        <div
          className="skill-map"
          onPointerDown={(e) => {
            if (e.pointerType !== 'mouse' || (e.target as Element).closest('button')) return;
            drag.current = { x: e.clientX, y: e.clientY, startX: pan.x, startY: pan.y };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onPointerMove={(e) => {
            if (drag.current)
              setPan({
                x: Math.max(-120, Math.min(120, drag.current.startX + e.clientX - drag.current.x)),
                y: Math.max(-95, Math.min(95, drag.current.startY + e.clientY - drag.current.y)),
              });
          }}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
        >
          <div
            className="skill-map-plane"
            style={{ transform: `translate(${pan.x}px,${pan.y}px) scale(${zoom})` }}
          >
            <svg
              className="skill-map-lines"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              {orbit.map(({ domain, x, y }) => (
                <path
                  key={domain.id}
                  d={`M50 50 Q${(x + 50) / 2 + 4} ${(y + 50) / 2 - 4} ${x} ${y}`}
                  stroke={cluster === domain.id ? domain.color : 'var(--violet)'}
                  opacity={cluster === domain.id ? 0.95 : 0.32}
                  fill="none"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            <button className="skill-center" aria-pressed={!cluster} onClick={() => setCluster('')}>
              Faizan Alam
            </button>
            {orbit.map(({ domain, x, y }) => (
              <button
                key={domain.id}
                className="skill-node"
                type="button"
                aria-pressed={cluster === domain.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                onClick={() => setCluster(cluster === domain.id ? '' : domain.id)}
                title={domain.name}
              >
                <DomainIcon domain={domain} size={19} />
                <span>{domain.short}</span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="panel skill-list-panel">
        <h2>Explore technologies</h2>
        <div className="skill-inputs">
          <label>
            <Search size={15} />
            <span>Search technologies</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. SQL"
            />
          </label>
          <label>
            Career domain
            <select value={cluster} onChange={(e) => setCluster(e.target.value as DomainId | '')}>
              <option value="">All domains</option>
              {domains.map((domain) => (
                <option key={domain.id} value={domain.id}>
                  {domain.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="skill-option-list" aria-label="Matching technologies">
          {visible.map((skill) => (
            <button
              className="chip"
              key={skill}
              aria-pressed={skill === valid}
              onClick={() => setSelected(skill)}
            >
              {skill}
            </button>
          ))}
        </div>
        {valid ? (
          <div className="skill-description" aria-live="polite">
            <h3>{valid}</h3>
            <p>
              {skillDescriptions[valid] ||
                additional[valid] ||
                'Listed in the supplied professional profile.'}
            </p>
            {related.length > 0 && (
              <div className="tags">
                {related.map((project) => (
                  <Link key={project.slug} href={`/projects/${project.slug}`}>
                    {project.name} <ArrowUpRight size={13} />
                  </Link>
                ))}
              </div>
            )}
            {picked && (
              <Link className="back-link" href={`/domains/${picked.id}`}>
                Explore {picked.short} <ArrowUpRight size={15} />
              </Link>
            )}
          </div>
        ) : (
          <p role="status">No technologies match this search.</p>
        )}
      </section>
    </div>
  );
}
