import { PageIntro } from '../../components/sections';
import { LabWorkspace } from '../../components/lab-workspace';
import { pageMeta } from '../../lib/page-meta';
import { experiments } from '../../lib/experiments';
export const metadata = pageMeta(
  'AI Lab',
  'Interactive experiments in retrieval, model evaluation, computer vision, speech and algorithms.',
  '/lab',
);
export default async function Lab({ searchParams }: { searchParams: Promise<{ experiment?: string }> }) {
  const { experiment } = await searchParams;
  const initial = experiments.find((item) => item[1] === experiment)?.[1];
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Interactive playground"
        title="Faizan’s AI Lab"
        description="Explore language models, vectors, vision, and algorithms through controlled examples."
      />
      <LabWorkspace initial={initial} key={initial} />
    </div>
  );
}
