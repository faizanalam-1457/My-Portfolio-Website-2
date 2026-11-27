import { PageIntro } from '../../../components/sections';
import { LabWorkspace } from '../../../components/lab-workspace';
import { pageMeta } from '../../../lib/page-meta';
export const metadata = pageMeta(
  'Computer Vision Playground',
  'Explore facial and hand landmarks using local simulations.',
  '/lab/computer-vision',
);
export default function VisionLab() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="AI Lab"
        title="Computer Vision Playground"
        description="Explore eye aspect ratio and simulated hand landmarks through two browser experiments."
      />
      <LabWorkspace initial="computer-vision" standalone />
      <div className="section">
        <LabWorkspace initial="gesture-recognition" standalone />
      </div>
    </div>
  );
}
