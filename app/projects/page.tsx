import { PageIntro } from '../../components/sections';
import { Filters } from '../../components/filters';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Projects',
  'Explore three AI engineering projects and their technical architectures.',
  '/projects',
);
export default function Projects() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Selected work"
        title="Projects"
        description="Technical case studies across LLM reliability, retrieval-augmented generation, and computer vision."
      />
      <Filters mode="projects" />
    </div>
  );
}
