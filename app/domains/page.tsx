import { CareerPicker } from '../../components/career';
import { PageIntro } from '../../components/sections';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Career domains',
  'Six professional domains across AI, data, full-stack, vision, cyber security and software engineering.',
  '/domains',
);
export default function Domains() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Professional focus"
        title="One engineer. Multiple dimensions."
        description="Explore the work, technical skills, and résumé most relevant to your team."
      />
      <CareerPicker />
    </div>
  );
}
