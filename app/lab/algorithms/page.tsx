import { PageIntro } from '../../../components/sections';
import { LabWorkspace } from '../../../components/lab-workspace';
import { pageMeta } from '../../../lib/page-meta';
export const metadata = pageMeta(
  'Algorithm Visualizer',
  'Step through insertion sort and bubble sort.',
  '/lab/algorithms',
);
export default function AlgorithmsLab() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="AI Lab"
        title="Algorithm Visualizer"
        description="Follow individual comparisons and swaps, from an unsorted array to a sorted result."
      />
      <LabWorkspace initial="algorithms" standalone />
    </div>
  );
}
