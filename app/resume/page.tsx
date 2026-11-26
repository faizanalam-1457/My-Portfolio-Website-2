import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PageIntro, RecruiterProfile } from '../../components/sections';
import { CopyButton, PrintButton } from '../../components/site-controls';
import { profile } from '../../lib/content';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Résumé',
  'Read or download Faizan Alam’s résumé and view a searchable HTML profile.',
  '/resume',
);
export default function Resume() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Résumé center"
        title="Résumé"
        description="Professional profile, education, internships and selected AI projects."
      />
      <div className="actions no-print">
        <a className="button primary" href={profile.resume} download>
          Download PDF <ArrowDown size={16} />
        </a>
        <a className="button secondary" href={profile.resume} target="_blank" rel="noreferrer">
          Open PDF <ArrowUpRight size={16} />
        </a>
        <PrintButton url={profile.resume}>Print PDF</PrintButton>
        <CopyButton text={profile.email}>Copy email</CopyButton>
      </div>
      <iframe
        className="resume-frame no-print"
        id="resume-preview"
        src={profile.resume}
        title="Faizan Alam résumé PDF"
      />
      <RecruiterProfile />
    </div>
  );
}
