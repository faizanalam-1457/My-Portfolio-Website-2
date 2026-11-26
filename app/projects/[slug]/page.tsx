import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile, projects } from '../../../lib/content';
import { pageMeta } from '../../../lib/page-meta';
import { Heading, PageIntro } from '../../../components/sections';
import { ProjectArt } from '../../../components/project-card';
import { Pipeline } from '../../../components/pipeline';
import { LabExplorer } from '../../../components/lab';

import { projectSource } from '../../../lib/project-source';
import { CodeBlock } from '../../../components/code-block';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((item) => item.slug === slug);
  return p ? pageMeta(p.name, p.summary, `/projects/${p.slug}`) : {};
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  const project = projects[i];
  if (!project) notFound();
  const previous = projects[(i + projects.length - 1) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const source = `${profile.github}/${project.repository}`;
  const example = projectSource[project.slug];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    author: { '@type': 'Person', name: profile.name },
    url: `${profile.site}/projects/${project.slug}`,
    sameAs: source,
  };
  return (
    <article className="wrap route-body case-study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Link className="back-link" href="/projects">
        <ArrowLeft size={16} /> Projects
      </Link>
      <PageIntro label={project.name} title={project.headline} description={project.summary} />
      <div className="actions">
        <a className="button primary" href={source}>
          View source on GitHub <ArrowUpRight size={16} />
        </a>
        <a className="button secondary" href="#case-demo">
          Try the simulation
        </a>
      </div>
      <figure>
        <ProjectArt project={project} />
        <figcaption>Illustrative architecture preview</figcaption>
      </figure>
      <section className="case-section">
        <Heading label="Problem" title="What the system addresses" />
        <p>{project.problem}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </section>
      <section className="case-section">
        <Heading
          label="Architecture"
          title="Follow the pipeline"
          description="Select a stage to see how it works."
        />
        <Pipeline steps={project.steps} />
      </section>
      <section className="case-section case-details">
        {[
          ['Implementation', project.implementation],
          ['Evaluation methodology', project.evaluation],
          ['Challenges & limitations', project.limitation],
          ['Potential improvements', project.roadmap],
        ].map(([title, copy]) => (
          <div className="panel" key={title}>
            <h2>{title}</h2>
            <p>{copy}</p>
          </div>
        ))}
      </section>
      <section className="case-section">
        <Heading label="Repository source" title="Code excerpt" description={example.label} />
        {project.slug === 'drowsiness-detection' && (
          <p>
            The architecture above follows the résumé’s MediaPipe and Eye Aspect Ratio prototype. The
            linked public notebook implements webcam inference with YOLOv5.
          </p>
        )}
        <CodeBlock>
          <code>{example.excerpt}</code>
        </CodeBlock>
        <a className="back-link" href={example.href}>
          View the source excerpt <ArrowUpRight size={15} />
        </a>
      </section>
      <section className="case-section" id="case-demo">
        <Heading label="Educational simulation" title={project.demo} />
        <LabExplorer initial={project.demo} standalone />
      </section>
      <nav className="case-nav" aria-label="Related projects">
        <Link href={`/projects/${previous.slug}`}>
          <ArrowLeft size={18} />
          <span>
            <small>Previous project</small>
            {previous.name}
          </span>
        </Link>
        <Link href={`/projects/${next.slug}`}>
          <span>
            <small>Next project</small>
            {next.name}
          </span>
          <ArrowRight size={18} />
        </Link>
      </nav>
    </article>
  );
}
