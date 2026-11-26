import { PageIntro, RecruiterProfile } from '../../components/sections';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Recruiter profile',
  'A concise, printable overview of Faizan Alam’s AI engineering background.',
  '/recruiter',
);
export default function Recruiter() {
  return (
    <div className="wrap route-body recruiter-mode">
      <PageIntro
        label="Recruiter profile"
        title="Faizan Alam"
        description="AI/ML Engineer · Generative AI Developer"
      />
      <RecruiterProfile />
    </div>
  );
}
