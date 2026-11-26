import { Badge } from './ui/badge';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Database, ScanEye, ShieldCheck } from 'lucide-react';
import { profile, projects } from '../lib/content';

export function ProjectArt({ project }: { project: (typeof projects)[number] }) {
  const Icon =
    project.slug === 'veriai'
      ? ShieldCheck
      : project.slug === 'hr-policy-rag-assistant'
        ? Database
        : ScanEye;
  const items =
    project.slug === 'veriai'
      ? [
          ['Claim extracted', '01'],
          ['Evidence retrieved', '02'],
          ['Verdict: supported', '03'],
        ]
      : project.slug === 'hr-policy-rag-assistant'
        ? [
            ['Policy document', '01'],
            ['Relevant passage', '02'],
            ['Grounded answer', '03'],
          ]
        : [
            ['Facial landmarks', '01'],
            ['Eye Aspect Ratio', '02'],
            ['Consecutive frames', '03'],
          ];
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
        {items.map(([label, n]) => (
          <div key={label}>
            <span>{n}</span>
            {label}
          </div>
        ))}
      </div>
      <small>Workflow illustration</small>
    </div>
  );
}

export function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="project-card">
      <ProjectArt project={project} />
      <div className="project-body">
        <p className="eyebrow">
          {project.slug === 'veriai' ? 'Flagship · ' : ''}
          {project.type}
        </p>
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <div className="tags">
          {project.tags.slice(0, 4).map((tag) => (
            <Badge key={tag}>{tag}</Badge>
          ))}
        </div>
        <div className="project-links">
          <Link href={`/projects/${project.slug}`}>
            Case study <ArrowRight size={15} />
          </Link>
          <a href={`${profile.github}/${project.repository}`}>
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </article>
  );
}
