import Link from 'next/link';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { PageIntro, RecruiterProfile } from '../../components/sections';
import { CopyButton, PrintButton } from '../../components/site-controls';
import { resumes } from '../../lib/resumes';
import { profile } from '../../lib/content';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Résumé center',
  'Preview and download Faizan Alam’s AI/ML, Data Analyst and Data Analyst/MERN résumés.',
  '/resume',
);
export default async function Resume({ searchParams }: { searchParams: Promise<{ role?: string }> }) {
  const { role } = await searchParams;
  const selected = resumes.find((item) => item.id === role) ?? resumes[0];
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Recruitment"
        title="Résumé center"
        description="Choose the version that matches the role. Each PDF includes the original academic and project information, with private phone details removed."
      />
      <div className="resume-cards">
        {resumes.map((item) => (
          <article className="panel resume-option" key={item.id} data-selected={item.id === selected.id}>
            <FileText size={27} />
            <h2>{item.title}</h2>
            <p>{item.summary}</p>
            <div className="tags">
              {item.focus.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            <div className="actions">
              <Link
                className="button secondary"
                href={`/resume?role=${item.id}#resume-preview`}
                aria-current={item.id === selected.id ? 'true' : undefined}
              >
                Preview <ArrowUpRight size={15} />
              </Link>
              <a className="button primary" href={item.file} download>
                Download PDF <ArrowDown size={16} />
              </a>
            </div>
          </article>
        ))}
      </div>
      <section className="domain-section" id="resume-preview">
        <h2>{selected.title} résumé</h2>
        <p>Source PDFs report different Class XII percentages. Confirmation is pending.</p>
        <div className="actions no-print">
          <a className="button secondary" href={selected.file} target="_blank" rel="noreferrer">
            Open PDF <ArrowUpRight size={16} />
          </a>
          <PrintButton url={selected.file}>Print PDF</PrintButton>
          <CopyButton text={selected.summary}>Copy professional summary</CopyButton>
          <CopyButton text={profile.email}>Copy email</CopyButton>
        </div>
        <iframe
          className="resume-frame no-print"
          id="resume-document"
          src={selected.file}
          title={`Faizan Alam ${selected.title} résumé PDF`}
          key={selected.id}
        />
      </section>
      <RecruiterProfile />
    </div>
  );
}
