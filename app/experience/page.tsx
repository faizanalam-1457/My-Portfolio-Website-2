import { EducationSection, ExperienceSection, PageIntro } from '../../components/sections';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Experience',
  'Internships in AI-enabled data analytics and web development.',
  '/experience',
);
export default function Experience() {
  return (
    <>
      <div className="wrap">
        <PageIntro
          label="Professional background"
          title="Experience"
          description="Applied data analytics, AI workflows, and responsive web development."
        />
      </div>
      <ExperienceSection />
      <EducationSection />
    </>
  );
}
