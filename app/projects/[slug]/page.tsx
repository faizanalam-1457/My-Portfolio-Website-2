import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { profile } from '../../../lib/content';
import { projects } from '../../../lib/projects';
import { repositoryInfo } from '../../../lib/repositories';
import { pageMeta } from '../../../lib/page-meta';
import { Heading, PageIntro } from '../../../components/sections';
import { ProjectArt } from '../../../components/project-card';
import { Pipeline } from '../../../components/pipeline';
import { LabWorkspace } from '../../../components/lab-workspace';
import { AnalyticsStudio } from '../../../components/analytics-studio';
import { ExpenseSandbox } from '../../../components/expense-sandbox';
import { RepositoryPanel } from '../../../components/repository';
import { projectSource, analyticsSource } from '../../../lib/project-source';
import { CodeBlock } from '../../../components/code-block';
type Props = { params: Promise<{ slug: string }> };
const snippets: Record<string, { label: string; excerpt: string; href: string }> = {
  ...projectSource,
  ...analyticsSource,
};
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = projects.find((project) => project.slug === slug);
  return item ? pageMeta(item.name, item.summary, `/projects/${item.slug}`) : {};
}
export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((project) => project.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const source = repositoryInfo(project.repository);
  const example = snippets[slug];
  const hasDemo = Boolean(project.experiment || project.studio || project.sandbox);
  const related = projects
    .filter(
      (item) => item.slug !== slug && item.domains.some((domain) => project.domains.includes(domain)),
    )
    .slice(0, 3);
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    author: { '@type': 'Person', name: profile.name },
    url: `${profile.site}/projects/${project.slug}`,
    sameAs: source?.url,
  };
  return (
    <article className="wrap route-body case-study">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <Link className="back-link" href="/projects">
        <ArrowLeft size={16} /> Project library
      </Link>
      <PageIntro
        label={`${project.name}${project.year ? ` · ${project.year}` : ''}`}
        title={project.headline}
        description={project.summary}
      />
      <div className="actions">
        {source && (
          <a className="button primary" href={source.url}>
            View source on GitHub <ArrowUpRight size={16} />
          </a>
        )}
        {hasDemo && (
          <a className="button secondary" href="#case-demo">
            Try the demonstration
          </a>
        )}
      </div>
      <figure>
        <ProjectArt project={project} />
        <figcaption>{project.image?.label ?? 'Illustrative architecture preview'}</figcaption>
      </figure>
      <div className="case-jump no-print">
        <nav aria-label="Case study sections">
          <a href="#case-overview">Overview</a>
          <a href="#case-architecture">Architecture</a>
          <a href="#case-implementation">Implementation</a>
          {hasDemo && <a href="#case-demo">Demo</a>}
          <a href="#case-repository">Repository</a>
        </nav>
      </div>
      <section className="case-section" id="case-overview">
        <Heading label="Problem and objective" title="What the system addresses" />
        <p>{project.problem}</p>
        <p>
          <strong>Audience:</strong> {project.audience}
        </p>
        <p className="case-evidence">{project.evidence}</p>
        <div className="tags">
          {project.tags.map((tag) => (
            <Link href={`/skills?q=${encodeURIComponent(tag)}`} key={tag}>
              {tag}
            </Link>
          ))}
        </div>
      </section>
      <section className="case-section" id="case-architecture">
        <Heading
          label="Architecture"
          title="Follow the pipeline"
          description="Select a stage to see how it works."
        />
        <Pipeline steps={project.steps} />
      </section>
      <section className="case-section case-details" id="case-implementation">
        {[
          ['Implementation', project.implementation],
          ['Testing and evaluation', project.evaluation],
          ['Challenges and limitations', project.limitation],
          ['Potential improvements', project.roadmap],
        ].map(([title, body]) => (
          <div className="panel" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </div>
        ))}
      </section>
      {example && (
        <section className="case-section">
          <Heading label="Repository source" title="Code excerpt" description={example.label} />
          <CodeBlock>
            <code>{example.excerpt}</code>
          </CodeBlock>
          <a className="back-link" href={example.href}>
            View the source excerpt <ArrowUpRight size={15} />
          </a>
        </section>
      )}
      {hasDemo && (
        <section className="case-section" id="case-demo">
          <Heading label="Interactive demonstration" title="Explore the workflow" />
          {project.studio && <AnalyticsStudio initial={project.studio} standalone />}
          {project.experiment && <LabWorkspace initial={project.experiment} standalone />}
          {project.sandbox && <ExpenseSandbox />}
        </section>
      )}
      <div className="case-section" id="case-repository">
        <RepositoryPanel name={project.repository} />
      </div>
      {related.length > 0 && (
        <section className="case-section">
          <h2>Related projects</h2>
          <div className="actions domain-tags">
            {related.map((item) => (
              <Link className="button secondary" key={item.slug} href={`/projects/${item.slug}`}>
                {item.name} <ArrowUpRight size={15} />
              </Link>
            ))}
          </div>
        </section>
      )}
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
