import { AnalyticsStudio } from '../../components/analytics-studio';
import { PageIntro } from '../../components/sections';
import { pageMeta } from '../../lib/page-meta';
import { studioModules } from '../../lib/studio';
export const metadata = pageMeta(
  'Analytics Studio',
  'Explore interactive synthetic customer, sales, churn, and finance dashboards.',
  '/analytics-studio',
);
export default async function Studio({ searchParams }: { searchParams: Promise<{ module?: string }> }) {
  const { module } = await searchParams;
  const initial = studioModules.find((item) => item.id === module)?.id;
  return (
    <div className="wrap route-body studio-route">
      <PageIntro
        label="Business intelligence"
        title="Analytics Studio"
        description="Filter the data, compare the metrics, and follow a question from dashboard to source rows."
      />
      <AnalyticsStudio initial={initial} key={initial} />
    </div>
  );
}
