import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PageIntro, ContactLinks } from '../../components/sections';
import { CopyButton, PrintButton } from '../../components/site-controls';
import { profile, achievements, experience, education } from '../../lib/content';
import { getDomain } from '../../lib/domains';
import { projectsFor } from '../../lib/projects';
import { getResume, recruiterRoles } from '../../lib/resumes';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Recruiter profile',
  'Role-specific, shareable, and printable professional profiles for Faizan Alam.',
  '/recruiter',
);
export default async function Recruiter({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const { role } = await searchParams;
  const selected = recruiterRoles.find((item) => item.id === role) ?? recruiterRoles[0];
  const domain = getDomain(selected.domain)!;
  const resume = getResume(domain.resume);
  return (
    <div className="wrap route-body recruiter-mode">
      <PageIntro label="Recruiter profile" title="Faizan Alam" description={selected.name} />
      <nav className="filter-row recruiter-roles no-print" aria-label="Recruiter role">
        {recruiterRoles.map((item) => (
          <Link
            className="chip"
            aria-current={item.id === selected.id ? 'page' : undefined}
            href={`/recruiter?role=${item.id}`}
            key={item.id}
          >
            {item.name}
          </Link>
        ))}
      </nav>
      <div className="recruiter">
        <section className="panel">
          <h2>Professional summary</h2>
          <p>{resume.summary}</p>
          <p>{domain.focus}</p>
          <p>
            {profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </p>
          <div className="tags">
            {domain.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>
        <div className="recruiter-grid">
          <section className="panel">
            <h2>Priority projects</h2>
            {projectsFor(domain.id).map((project) => (
              <article key={project.slug}>
                <h3>
                  <Link href={`/projects/${project.slug}`}>
                    {project.name} <ArrowUpRight size={14} />
                  </Link>
                </h3>
                <p>{project.summary}</p>
              </article>
            ))}
          </section>
          <section className="panel">
            <h2>Experience</h2>
            {domain.experience.map((index) => (
              <article key={index}>
                <h3>{experience[index].company}</h3>
                <p>
                  {experience[index].role} · {experience[index].date}
                </p>
              </article>
            ))}
            <h2>Education</h2>
            <p>
              {education[0].name} · {education[0].place} · {education[0].date}
            </p>
            <h2>Credentials and activities</h2>
            <ul>
              {domain.certifications.map((index) => (
                <li key={index}>
                  {achievements[index][0]} · {achievements[index][1]}
                </li>
              ))}
            </ul>
          </section>
        </div>
        <div className="actions no-print">
          <a className="button primary" href={resume.file} download>
            Download {resume.title} résumé <ArrowDown size={16} />
          </a>
          <PrintButton>Print profile</PrintButton>
          <CopyButton text={`${profile.site}/recruiter?role=${selected.id}`}>
            Copy profile link
          </CopyButton>
        </div>
        <ContactLinks />
      </div>
    </div>
  );
}
