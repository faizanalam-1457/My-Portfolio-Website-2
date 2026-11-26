import {
  AboutSection,
  AchievementSection,
  EducationSection,
  Heading,
  PageIntro,
} from '../../components/sections';
import { Filters } from '../../components/filters';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'About',
  'Professional background, technical skills and education.',
  '/about',
);
export default async function About({ searchParams }: { searchParams: Promise<{ skill?: string }> }) {
  const { skill } = await searchParams;
  return (
    <>
      <div className="wrap">
        <PageIntro
          label="About"
          title="Faizan Alam"
          description="AI/ML engineer and final-year student in Kanpur, India."
        />
      </div>
      <AboutSection />
      <section className="section wrap" id="skills">
        <Heading label="Skills" title="Technical toolkit" />
        <Filters mode="skills" initialQuery={typeof skill === 'string' ? skill : ''} key={skill} />
      </section>
      <EducationSection />
      <AchievementSection />
    </>
  );
}
