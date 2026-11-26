import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import {
  AboutSection,
  AchievementSection,
  EducationSection,
  ExperienceSection,
  Heading,
  Hero,
  ProjectSection,
} from '../components/sections';
import { Filters } from '../components/filters';
import { ContactSection } from '../components/contact-section';
import { Terminal } from '../components/site-controls';
import { GitHubActivity } from '../components/github-activity';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <Hero />
      <ProjectSection />
      <section className="section wrap lab-callout">
        <div className="panel">
          <FlaskConical size={25} />
          <Heading
            label="Interactive playground"
            title="Step into the AI Lab."
            description="Trace a claim to its evidence, explore retrieval, and change the inputs to a model evaluation."
          />
          <Link className="button primary" href="/lab">
            Explore the AI Lab <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>
      <AboutSection />
      <ExperienceSection />
      <section className="section wrap" id="skills">
        <Heading
          label="Skills"
          title="Technical toolkit"
          description="Explore by discipline or search for a specific technology."
        />
        <Filters mode="skills" />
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
