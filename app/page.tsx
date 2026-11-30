import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight, BarChart3, FlaskConical } from 'lucide-react';
import {
  AboutSection,
  AchievementSection,
  EducationSection,
  ExperienceSection,
  Heading,
} from '../components/sections';
import { CareerPicker } from '../components/career';
import { EditorialWork, PortraitHero } from '../components/editorial-home';
import { ContactSection } from '../components/contact-section';
import { Terminal } from '../components/site-controls';
import { GitHubActivity } from '../components/github-activity';
import { Reveal } from '../components/motion-kit';

export const metadata: Metadata = { alternates: { canonical: '/' } };
export default function Home() {
  return (
    <>
      <PortraitHero />
      <EditorialWork />
      <section className="section wrap" id="domains">
        <Heading label="Career domains" title="Explore by discipline" />
        <CareerPicker />
      </section>
      <section className="section wrap" id="labs">
        <Reveal>
          <Heading label="Interactive workspaces" title="Labs and demos" />
        </Reveal>
        <div className="workspace-links">
          <Link className="panel workspace-link" href="/lab">
            <FlaskConical size={25} />
            <div>
              <h3>AI Lab</h3>
              <p>Experiment with retrieval, model behavior, computer vision, and algorithms.</p>
            </div>
            <ArrowUpRight size={18} />
          </Link>
          <Link className="panel workspace-link" href="/analytics-studio">
            <BarChart3 size={25} />
            <div>
              <h3>Analytics Studio</h3>
              <p>Filter sample sales, churn and finance data in interactive dashboards.</p>
            </div>
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </section>
      <AboutSection />
      <ExperienceSection />
      <section className="wrap section" id="skills">
        <div className="section-row">
          <Heading
            label="Technical toolkit"
            title="Skills and tools"
            description="Browse skills by domain and follow technologies back to the projects that use them."
          />
          <Link className="button secondary" href="/skills">
            Explore the constellation <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <EducationSection />
      <AchievementSection />
      <GitHubActivity />
      <div className="wrap">
        <Terminal />
      </div>
      <ContactSection />
    </>
  );
}
