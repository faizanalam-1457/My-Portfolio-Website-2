import { PageIntro } from '../../components/sections';
import { ProjectDiscovery } from '../../components/project-discovery';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Project library',
  'Search technical case studies across AI, business intelligence, MERN, computer vision, and Python automation.',
  '/projects',
);
export default function Projects() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Selected work"
        title="Project library"
        description="Explore implementation, architecture and interactive demonstrations across AI engineering, data analytics and software."
      />
      <ProjectDiscovery />
    </div>
  );
}
