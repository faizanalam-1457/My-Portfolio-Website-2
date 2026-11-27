import { PageIntro } from '../../components/sections';
import { SkillUniverse } from '../../components/skill-universe';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Skills',
  'Explore the technical constellation and search technologies tied to actual projects.',
  '/skills',
);
export default async function Skills({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const initial = typeof q === 'string' ? q.slice(0, 100) : '';
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Technical toolkit"
        title="Skills and technologies"
        description="Choose a career cluster or search the stack, then follow a skill to the project where it appears."
      />
      <SkillUniverse initial={initial} key={initial} />
    </div>
  );
}
