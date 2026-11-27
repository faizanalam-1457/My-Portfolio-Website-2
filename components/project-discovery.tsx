'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Grid2X2, List, Search, X } from 'lucide-react';
import { ProjectArt, ProjectCard } from './project-card';
import { projects, featuredSlugs, type Project } from '../lib/projects';
import { domains } from '../lib/domains';

const tech = Array.from(new Set(projects.flatMap((project) => project.tags))).sort();
const years = Array.from(new Set(projects.flatMap((project) => project.year ?? []))).sort(
  (a, b) => b - a,
);
const featured = featuredSlugs.flatMap(
  (slug) => projects.find((project) => project.slug === slug) ?? [],
);
const filterOptions = [
  'Generative AI',
  'RAG',
  'Computer Vision',
  'Full-Stack Development',
  'Data Analytics',
  'Business Intelligence',
  'Automation',
];

export function ProjectDiscovery() {
  const [category, setCategory] = useState('All');
  const [domain, setDomain] = useState('');
  const [technology, setTechnology] = useState('');
  const [year, setYear] = useState('');
  const [query, setQuery] = useState('');
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
  const [preview, setPreview] = useState<Project>();
  const dialog = useRef<HTMLDialogElement>(null);
  const list = projects.filter(
    (project) =>
      (category === 'All' || project.categories.includes(category)) &&
      (!domain || project.domains.some((id) => id === domain)) &&
      (!technology || project.tags.includes(technology)) &&
      (!year || String(project.year) === year) &&
      `${project.name} ${project.summary} ${project.tags.join(' ')}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="project-toolbar panel">
        <label>
          <span>Search projects</span>
          <span className="search-inline">
            <Search size={17} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name, technology, or topic"
            />
          </span>
        </label>
        <label>
          Domain
          <select value={domain} onChange={(e) => setDomain(e.target.value)}>
            <option value="">All domains</option>
            {domains.map((item) => (
              <option value={item.id} key={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Technology
          <select value={technology} onChange={(e) => setTechnology(e.target.value)}>
            <option value="">All technologies</option>
            {tech.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <label>
          Year
          <select value={year} onChange={(e) => setYear(e.target.value)}>
            <option value="">All years</option>
            {years.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
        <div className="project-view">
          <button
            className="icon-button"
            aria-label="Grid view"
            aria-pressed={layout === 'grid'}
            onClick={() => setLayout('grid')}
          >
            <Grid2X2 size={18} />
          </button>
          <button
            className="icon-button"
            aria-label="List view"
            aria-pressed={layout === 'list'}
            onClick={() => setLayout('list')}
          >
            <List size={18} />
          </button>
        </div>
      </div>
      <div className="filter-row" aria-label="Project categories">
        {['All', ...filterOptions].map((item) => (
          <button
            key={item}
            className="chip"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="project-results">
        <span role="status">
          {list.length} {list.length === 1 ? 'project' : 'projects'}
        </span>
        {(!list.length || category !== 'All' || domain || technology || year || query) && (
          <button
            className="text-button"
            onClick={() => {
              setCategory('All');
              setDomain('');
              setTechnology('');
              setYear('');
              setQuery('');
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      <div className={`project-grid ${layout === 'list' ? 'project-list' : ''}`}>
        {list.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            onPreview={() => {
              setPreview(project);
              dialog.current?.showModal();
            }}
          />
        ))}
      </div>
      <dialog
        className="project-preview-dialog"
        ref={dialog}
        aria-labelledby="project-preview-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        {preview && (
          <div className="project-preview-inner">
            <header>
              <p className="eyebrow">{preview.type}</p>
              <button
                className="icon-button"
                aria-label="Close project preview"
                onClick={() => dialog.current?.close()}
              >
                <X size={21} />
              </button>
            </header>
            <h2 id="project-preview-title">{preview.name}</h2>
            <ProjectArt project={preview} />
            <p>{preview.summary}</p>
            <Link
              href={`/projects/${preview.slug}`}
              className="button primary"
              onClick={() => dialog.current?.close()}
            >
              Open case study <ArrowUpRight size={16} />
            </Link>
          </div>
        )}
      </dialog>
    </>
  );
}
export function FeaturedProjects() {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const project = featured[active];
  const select = (change: number) =>
    setActive((index) => (index + change + featured.length) % featured.length);
  const start = useRef<number | null>(null);
  return (
    <section className="wrap section" id="projects">
      <div className="section-row">
        <div className="section-heading">
          <p className="eyebrow">
            <span />
            Selected work
          </p>
          <h2>Systems, insight, and interfaces.</h2>
        </div>
        <Link href="/projects" className="button secondary">
          Browse project library <ArrowUpRight size={17} />
        </Link>
      </div>
      <div
        className="featured-shell"
        onTouchStart={(e) => {
          start.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (start.current === null) return;
          const change = e.changedTouches[0].clientX - start.current;
          start.current = null;
          if (Math.abs(change) > 60) select(change < 0 ? 1 : -1);
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={project.slug}
            className="featured-card"
            initial={reduced ? false : { opacity: 0.35, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0.25, y: -4 }}
            transition={{ duration: 0.16 }}
          >
            <ProjectArt project={project} />
            <div className="featured-body">
              <p className="eyebrow">
                {project.type}
                {project.year ? ` · ${project.year}` : ''}
              </p>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <div className="tags">
                {project.tags.slice(0, 5).map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <Link className="button primary" href={`/projects/${project.slug}`}>
                Explore case study <ArrowUpRight size={15} />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="featured-actions">
          <button
            className="icon-button"
            aria-label="Previous featured project"
            onClick={() => select(-1)}
          >
            <ArrowLeft size={18} />
          </button>
          <div className="featured-indicators">
            {featured.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                aria-label={`Show ${item.name}`}
                aria-pressed={active === i}
                onClick={() => setActive(i)}
              >
                <span />
              </button>
            ))}
          </div>
          <button className="icon-button" aria-label="Next featured project" onClick={() => select(1)}>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
