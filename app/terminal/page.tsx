import { Terminal } from '../../components/site-controls';
import { PageIntro } from '../../components/sections';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Developer terminal',
  'Explore portfolio domains, projects, and résumé links using predefined commands.',
  '/terminal',
);
export default function TerminalPage() {
  return (
    <div className="wrap route-body">
      <PageIntro
        label="Developer tools"
        title="Developer terminal"
        description="Explore the portfolio using a keyboard-friendly command interface."
      />
      <Terminal expanded />
    </div>
  );
}
