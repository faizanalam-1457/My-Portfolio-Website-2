import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BarChart3, ScanEye, ShieldCheck, Workflow, Code2 } from 'lucide-react';
import type { Project } from '../lib/projects';
import { Badge } from './ui/badge';
import { RepositoryPanel } from './repository';

export function ProjectArt({ project }: { project: Project }) {
  if (project.image)
    return (
      <div className={`project-art screenshot-art ${project.accent}`}>
        <Image
          src={project.image.src}
          width={1000}
          height={570}
          alt={`${project.name} — ${project.image.label}`}
          sizes="(max-width: 720px) 94vw, (max-width: 1100px) 50vw, 400px"
        />
        <small>{project.image.label}</small>
      </div>
    );
  const Icon =
    project.slug === 'veriai'
      ? ShieldCheck
      : project.domains.includes('computer-vision')
        ? ScanEye
        : project.studio
          ? BarChart3
          : project.sandbox
            ? Code2
            : Workflow;
  return (
    <div
      className={`project-art ${project.accent}`}
      role="img"
      aria-label={`Illustrative workflow for ${project.name}`}
    >
      <span className="art-grid" aria-hidden />
      <div className="art-orbit" aria-hidden>
        <div>
          <Icon size={35} strokeWidth={1.25} />
        </div>
      </div>
      <div className="art-steps" aria-hidden>
        {project.steps.slice(0, 3).map(([name], index) => (
          <div key={name}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {name}
          </div>
        ))}
      </div>
      <small>Workflow illustration</small>
    </div>
  );
}

export function ProjectCard({
  project,
  onPreview,
  compact = false,
}: {
  project: Project;
  onPreview?: () => void;
  compact?: boolean;
}) {
  return (
    <article className="project-card">
      <ProjectArt project={project} />
      <div className="project-body">
        <p className="eyebrow">
          {project.slug === 'veriai' ? 'Flagship · ' : ''}
          {project.type}
          {project.year ? ` · ${project.year}` : ''}
        </p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="tags">
          {project.tags.slice(0, 5).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <div className="project-links">
          <Link href={`/projects/${project.slug}`}>
            Case study <ArrowRight size={15} />
          </Link>
          {onPreview && <button onClick={onPreview}>Quick preview</button>}
        </div>
        {!compact && <RepositoryPanel name={project.repository} compact />}
      </div>
    </article>
  );
}
