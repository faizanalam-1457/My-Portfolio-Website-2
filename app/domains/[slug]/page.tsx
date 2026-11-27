import type { CSSProperties } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { domains, getDomain, type DomainId } from '../../../lib/domains';
import { projectsFor } from '../../../lib/projects';
import { achievements, experience } from '../../../lib/content';
import { getResume } from '../../../lib/resumes';
import { pageMeta } from '../../../lib/page-meta';
import { ProjectCard } from '../../../components/project-card';
import { DomainArtwork } from '../../../components/domain-artwork';
import { RestPlayground } from '../../../components/rest-playground';
import { Heading } from '../../../components/sections';
import { Pipeline } from '../../../components/pipeline';
import { Reveal } from '../../../components/motion-kit';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return domains.map(({ id }) => ({ slug: id }));
}
export async function generateMetadata({ params }: Props) {
  const domain = getDomain((await params).slug);
  return domain ? pageMeta(domain.name, domain.summary, `/domains/${domain.id}`) : {};
}
const workflows: Record<DomainId, readonly (readonly [string, string])[]> = {
  'ai-ml': [
    ['Ingest', 'Prepare documents and source metadata.'],
    ['Retrieve', 'Find relevant evidence for a question or atomic claim.'],
    ['Verify', 'Compare a claim with evidence and evaluate error classes.'],
  ],
  'data-analytics': [
    ['Source data', 'Establish what a raw row represents.'],
    ['Model', 'Use SQL and Power Query to define a reliable grain.'],
    ['Report', 'Compare decision-relevant KPIs with consistent filters.'],
  ],
  'full-stack': [
    ['Interface', 'Capture transactions through an accessible React form.'],
    ['API', 'Validate REST requests and apply account access boundaries.'],
    ['Persistence', 'Store transaction data and recalculate summaries after changes.'],
  ],
  'computer-vision': [
    ['Input', 'Capture or simulate a frame sequence.'],
    ['Landmarks', 'Estimate stable geometric points across frames.'],
    ['Decision', 'Use thresholds or gesture mapping to update interface state.'],
  ],
  'cyber-security': [
    ['Identify assets', 'Describe what information and operations require protection.'],
    ['Map trust boundaries', 'Mark where data crosses between clients, services, and storage.'],
    ['Apply controls', 'Pair a relevant defensive control with each identified risk.'],
  ],
  'software-engineering': [
    ['Define boundaries', 'Isolate responsibilities and represent inputs explicitly.'],
    ['Implement', 'Build a small, testable component for each responsibility.'],
    ['Verify', 'Cover normal, boundary and failure cases before release.'],
  ],
};
export default async function DomainPage({ params }: Props) {
  const domain = getDomain((await params).slug);
  if (!domain) notFound();
  const resume = getResume(domain.resume);
  const projects = projectsFor(domain.id);
  return (
    <div
      className="wrap route-body domain-page"
      style={{ '--domain-dark': domain.color, '--domain-light': domain.light } as CSSProperties}
    >
      <header className="domain-hero panel">
        <div>
          <Link className="back-link" href="/domains">
            All domains
          </Link>
          <p className="eyebrow">
            <span />
            Professional focus
          </p>
          <h1>{domain.name}</h1>
          <p>{domain.summary}</p>
          <div className="actions">
            <a className="button primary" href={resume.file} download>
              Download {resume.title} résumé <ArrowDown size={17} />
            </a>
            <Link className="button secondary" href={domain.lab}>
              Explore demonstration <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <DomainArtwork domain={domain} />
      </header>
      <section className="domain-section">
        <Reveal>
          <Heading label="Focus & skills" title="How I approach the work" description={domain.focus} />
        </Reveal>
        <div className="tags domain-tags">
          {domain.skills.map((skill) => (
            <Link key={skill} href={`/skills?q=${encodeURIComponent(skill)}`}>
              {skill}
            </Link>
          ))}
        </div>
      </section>
      <section className="domain-section">
        <Heading label="Interactive workflow" title="Explore the technical process" />
        <Pipeline steps={workflows[domain.id]} />
      </section>
      {domain.id === 'full-stack' && (
        <div className="domain-section">
          <RestPlayground />
        </div>
      )}
      <section className="domain-section">
        <Heading label="Project evidence" title="Relevant work" />
        {projects.length ? (
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        ) : (
          <div className="panel">
            <p>
              Cyber Security is an academic Honours specialization. Explore the defensive design exercise
              and account-scoped architecture examples.
            </p>
            <Link className="back-link" href="/projects/expense-tracker">
              Expense Tracker architecture <ArrowUpRight size={15} />
            </Link>
          </div>
        )}
      </section>
      <div className="domain-section case-details">
        <section className="panel">
          <h2>Relevant experience</h2>
          {domain.experience.length ? (
            domain.experience.map((index) => (
              <p key={index}>
                <strong>{experience[index].role}</strong>
                <br />
                {experience[index].company} · {experience[index].date}
              </p>
            ))
          ) : (
            <p>
              Academic coursework and Honours specialization at Allenhouse Institute of Technology, AKTU.
            </p>
          )}
          <Link className="back-link" href="/experience">
            Experience and education <ArrowUpRight size={15} />
          </Link>
        </section>
        <section className="panel">
          <h2>Credentials and activities</h2>
          {domain.certifications.length ? (
            <ul>
              {domain.certifications.map((index) => (
                <li key={index}>
                  {achievements[index][0]} · {achievements[index][1]}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              Honours specialization in Cyber Security, alongside coursework in operating systems and
              networks.
            </p>
          )}
        </section>
      </div>
      <section className="domain-section">
        <Heading label="Related career domains" title="Continue exploring" />
        <div className="actions">
          {domains
            .filter((item) => item.id !== domain.id)
            .slice(0, 3)
            .map((item) => (
              <Link className="button secondary" href={`/domains/${item.id}`} key={item.id}>
                {item.short} <ArrowUpRight size={15} />
              </Link>
            ))}
          <Link className="button primary" href={`/contact?domain=${domain.id}`}>
            Discuss an opportunity <ArrowUpRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
