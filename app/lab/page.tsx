import { PageIntro } from '../../components/sections';
import { LabExplorer } from '../../components/lab';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'AI Lab',
  'Interactive simulations for claim verification, RAG, computer vision, neural networks and evaluation.',
  '/lab',
);
export default function Lab() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Interactive playground"
        title="Faizan’s AI Lab"
        description="Explore the mechanisms behind AI systems through five interactive educational simulations."
      />
      <LabExplorer />
    </div>
  );
}
