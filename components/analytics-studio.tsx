'use client';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Download, Maximize, Minimize, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { studioModules, aggregate, filterRows, metrics, rowsToCSV, sampleRows } from '../lib/studio';
import type { StudioModule } from '../lib/projects';
import { useMotionLevel } from './motion-kit';

const AnalyticsCharts = dynamic(() => import('./analytics-charts').then((mod) => mod.AnalyticsCharts), {
  ssr: false,
  loading: () => (
    <div className="panel studio-chart-skeleton" aria-busy="true">
      Loading charts…
    </div>
  ),
});
const empty = { from: '', to: '', category: '', segment: '', drill: '', outcome: '' };
const schema = [
  [
    'FactSales',
    'One row per sales line. DateKey, CustomerKey and ProductKey join to dimension keys. Sales amount and quantity are analyzed at this grain.',
  ],
  [
    'DimCustomer',
    'Customer attributes provide consistent grouping across sales and customer detail views.',
  ],
  ['DimProduct', 'Product attributes and categories enable roll-ups and detailed product comparisons.'],
  ['DimCalendar', 'A shared date key supports reporting by month, quarter and year.'],
  [
    'Budget',
    'The budget table supplies a target for comparison. Align the reporting period to the budget grain before calculating attainment.',
  ],
] as const;
const sqlExamples = [
  [
    'Average order value',
    'SELECT SUM(order_amount) / NULLIF(COUNT(DISTINCT order_id), 0) AS average_order_value\nFROM sample_orders;',
  ],
  [
    'Repeat purchase rate',
    'WITH orders_by_customer AS (\n  SELECT customer_id, COUNT(DISTINCT order_id) AS orders\n  FROM sample_orders GROUP BY customer_id\n)\nSELECT AVG(CASE WHEN orders > 1 THEN 1.0 ELSE 0.0 END) AS repeat_rate\nFROM orders_by_customer;',
  ],
  [
    'Category revenue',
    'SELECT category, SUM(order_amount) AS revenue\nFROM sample_orders GROUP BY category ORDER BY revenue DESC;',
  ],
] as const;
function format(value: number, type: string) {
  return new Intl.NumberFormat(
    'en-US',
    type === 'money'
      ? { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }
      : type === 'percent'
        ? { style: 'percent', maximumFractionDigits: 1 }
        : { maximumFractionDigits: type === 'decimal' ? 2 : 0 },
  ).format(type === 'percent' ? value / 100 : value);
}

export function AnalyticsStudio({
  initial = 'customer-trends',
  standalone = false,
}: {
  initial?: StudioModule;
  standalone?: boolean;
}) {
  const [module, setModule] = useState(initial);
  const [filters, setFilters] = useState(empty);
  const [view, setView] = useState(0);
  const [node, setNode] = useState(0);
  const [queryIndex, setQueryIndex] = useState(0);
  const [page, setPage] = useState(0);
  const [full, setFull] = useState(false);
  const [wideAllowed, setWideAllowed] = useState(false);
  const [notice, setNotice] = useState('');
  const root = useRef<HTMLDivElement>(null);
  const level = useMotionLevel();
  const raw = useMemo(() => sampleRows(module), [module]);
  const rows = useMemo(() => filterRows(raw, filters), [raw, filters]);
  const meta = studioModules.find((item) => item.id === module)!;
  const categories = Array.from(new Set(raw.map((row) => row.category)));
  const segments = Array.from(new Set(raw.map((row) => row.segment)));
  const isSales = module === 'sales-management';
  const isChurn = module === 'customer-churn';
  const isFinance = module === 'finance';
  const dimension = isSales && view === 1 ? 'customer' : isSales && view === 2 ? 'product' : 'category';
  const drill =
    dimension === 'category'
      ? []
      : aggregate(filterRows(raw, { ...filters, drill: '' }), dimension)
          .sort((a, b) => b.value - a.value)
          .slice(0, 12);
  const grouped = aggregate(rows, dimension);
  const months = aggregate(rows, 'date');
  const pageCount = Math.max(1, Math.ceil(rows.length / 8));
  useEffect(() => {
    const frame = requestAnimationFrame(() => setWideAllowed(document.fullscreenEnabled));
    const changed = () => setFull(document.fullscreenElement === root.current);
    document.addEventListener('fullscreenchange', changed);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('fullscreenchange', changed);
    };
  }, []);
  function update<K extends keyof typeof empty>(key: K, value: string) {
    setFilters((previous) => ({ ...previous, [key]: value }));
    setPage(0);
  }
  function switchModule(next: StudioModule) {
    setModule(next);
    setFilters(empty);
    setPage(0);
    setView(0);
    setNode(0);
    setQueryIndex(0);
    setNotice('');
  }
  function exportRows() {
    const url = URL.createObjectURL(new Blob([rowsToCSV(rows)], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `synthetic-${module}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice(`Exported ${rows.length} synthetic rows.`);
  }
  return (
    <div className="studio-root" ref={root}>
      {!standalone && (
        <div className="studio-tabs filter-row" aria-label="Analytics dashboards">
          {studioModules.map((item) => (
            <button
              key={item.id}
              className="chip"
              aria-pressed={module === item.id}
              onClick={() => switchModule(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      )}
      <div className="studio-shell">
        <header className="studio-heading">
          <div>
            <p className="eyebrow">
              <span />
              Synthetic sample dataset
            </p>
            <h2>{meta.name}</h2>
            <p>{meta.description}</p>
          </div>
          <div className="actions">
            <button className="button secondary" disabled={!rows.length} onClick={exportRows}>
              <Download size={16} /> Export CSV
            </button>
            {wideAllowed && (
              <button
                className="icon-button"
                aria-label={full ? 'Exit full screen' : 'Open full screen'}
                onClick={() => {
                  void (full ? document.exitFullscreen() : root.current?.requestFullscreen())?.catch(
                    () => setNotice('Full screen could not be opened.'),
                  );
                }}
              >
                {full ? <Minimize size={18} /> : <Maximize size={18} />}
              </button>
            )}
          </div>
        </header>
        {isSales && (
          <div className="filter-row" aria-label="Sales dashboard views">
            {['Sales Overview', 'Customer Analysis', 'Product Analysis'].map((name, index) => (
              <button
                className="chip"
                key={name}
                aria-pressed={view === index}
                onClick={() => {
                  setView(index);
                  update('drill', '');
                }}
              >
                {name}
              </button>
            ))}
          </div>
        )}
        <div className="studio-filters panel">
          <label>
            From month
            <input
              type="month"
              min="2025-01"
              max={filters.to || '2026-12'}
              value={filters.from}
              onChange={(e) => update('from', e.target.value)}
            />
          </label>
          <label>
            To month
            <input
              type="month"
              min={filters.from || '2025-01'}
              max="2026-12"
              value={filters.to}
              onChange={(e) => update('to', e.target.value)}
            />
          </label>
          <label>
            {isChurn ? 'Risk category' : 'Category'}
            <select value={filters.category} onChange={(e) => update('category', e.target.value)}>
              <option value="">All categories</option>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            {isFinance ? 'Transaction type' : 'Segment'}
            <select value={filters.segment} onChange={(e) => update('segment', e.target.value)}>
              <option value="">All segments</option>
              {segments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          {isChurn && (
            <label>
              Outcome
              <select value={filters.outcome} onChange={(e) => update('outcome', e.target.value)}>
                <option value="">All outcomes</option>
                <option>Churned</option>
                <option>Retained</option>
              </select>
            </label>
          )}
          {drill.length > 0 && (
            <label>
              Drill through to {dimension}
              <select value={filters.drill} onChange={(e) => update('drill', e.target.value)}>
                <option value="">All {dimension}s</option>
                {drill.map((item) => (
                  <option key={item.name}>{item.name}</option>
                ))}
              </select>
            </label>
          )}
          <button
            className="button secondary"
            onClick={() => {
              setFilters(empty);
              setPage(0);
            }}
          >
            <RotateCcw size={15} /> Reset filters
          </button>
        </div>
        <p className="studio-status" role="status">
          {notice || `${rows.length} of ${raw.length} synthetic records`}
        </p>
        <dl className="studio-kpis">
          {metrics(rows, module).map((item) => (
            <motion.div
              key={item.label}
              className="panel"
              animate={level === 'minimal' ? undefined : { opacity: [0.7, 1], y: [4, 0] }}
              transition={{ duration: 0.2 }}
            >
              <dt>{item.label}</dt>
              <dd>{format(item.value, item.format)}</dd>
            </motion.div>
          ))}
        </dl>
        {rows.length ? (
          <AnalyticsCharts rows={rows} module={module} dimension={dimension} />
        ) : (
          <div className="panel">
            <p>No sample rows match these filters.</p>
          </div>
        )}
        {isChurn && (
          <section className="panel studio-table-panel">
            <h3>Risk and plan distribution</h3>
            <div className="studio-table-scroll" tabIndex={0}>
              <table className="heatmap">
                <caption>Sample churn count by group</caption>
                <thead>
                  <tr>
                    <th scope="col">Risk group</th>
                    {segments.map((segment) => (
                      <th key={segment} scope="col">
                        {segment}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {categories.map((category) => (
                    <tr key={category}>
                      <th scope="row">{category}</th>
                      {segments.map((segment) => {
                        const count = rows.filter(
                          (row) =>
                            row.category === category &&
                            row.segment === segment &&
                            row.outcome === 'Churned',
                        ).length;
                        return (
                          <td
                            key={segment}
                            style={{
                              background: `color-mix(in srgb,var(--studio-accent) ${Math.min(32, count * 5)}%,var(--surface))`,
                            }}
                          >
                            {count}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <details className="panel studio-table-panel">
          <summary>Chart data and source records</summary>
          <div className="studio-table-scroll" tabIndex={0}>
            <table>
              <caption>
                {dimension === 'category'
                  ? 'Category'
                  : dimension === 'customer'
                    ? 'Customer'
                    : 'Product'}{' '}
                totals
              </caption>
              <thead>
                <tr>
                  <th scope="col">Group</th>
                  <th scope="col">Records</th>
                  <th scope="col">{isChurn ? 'Churned' : isFinance ? 'Total activity' : 'Revenue'}</th>
                </tr>
              </thead>
              <tbody>
                {grouped.map((group) => (
                  <tr key={group.name}>
                    <th scope="row">{group.name}</th>
                    <td>{group.count}</td>
                    <td>{isChurn ? group.churned : format(group.value, 'money')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="studio-table-scroll" tabIndex={0}>
            <table>
              <caption>Monthly trend values</caption>
              <thead>
                <tr>
                  <th scope="col">Month</th>
                  <th scope="col">{isFinance ? 'Income' : isChurn ? 'Retained' : 'Revenue'}</th>
                  {(isFinance || isChurn || isSales) && (
                    <th scope="col">{isFinance ? 'Expenses' : isChurn ? 'Churned' : 'Target'}</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {months.map((row) => (
                  <tr key={row.name}>
                    <th scope="row">{row.name}</th>
                    <td>
                      {isChurn ? row.retained : format(isFinance ? row.income : row.value, 'money')}
                    </td>
                    {(isFinance || isChurn || isSales) && (
                      <td>
                        {isChurn ? row.churned : format(isFinance ? row.expenses : row.target, 'money')}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="studio-table-scroll" tabIndex={0}>
            <table>
              <caption>Filtered synthetic rows</caption>
              <thead>
                <tr>
                  {['Date', 'Category', 'Segment', 'Item', 'Outcome', isChurn ? 'Count' : 'Amount'].map(
                    (label) => (
                      <th scope="col" key={label}>
                        {label}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {rows.slice(page * 8, page * 8 + 8).map((row, index) => (
                  <tr key={`${row.date}-${index}`}>
                    <td>{row.date}</td>
                    <td>{row.category}</td>
                    <td>{row.segment}</td>
                    <td>{row.product}</td>
                    <td>{row.outcome}</td>
                    <td>{isChurn ? row.value : format(row.value, 'money')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="actions">
            <button className="chip" disabled={page === 0} onClick={() => setPage(page - 1)}>
              Previous rows
            </button>
            <span>
              Page {page + 1} of {pageCount}
            </span>
            <button className="chip" disabled={page + 1 >= pageCount} onClick={() => setPage(page + 1)}>
              Next rows
            </button>
          </div>
        </details>
        <div className="studio-explain">
          {isSales && (
            <section className="panel">
              <h3>Explore the star schema</h3>
              <div className="schema-nodes">
                {schema.map(([name], index) => (
                  <button
                    className="chip"
                    aria-pressed={node === index}
                    key={name}
                    onClick={() => setNode(index)}
                  >
                    {name}
                  </button>
                ))}
              </div>
              <p aria-live="polite">{schema[node][1]}</p>
              <div className="illustrative-code">
                <strong>Illustrative DAX</strong>
                <pre tabIndex={0}>
                  <code>
                    {
                      'Revenue = SUM(FactSales[SalesAmount])\nTarget Attainment = DIVIDE([Revenue], [Sales Target])'
                    }
                  </code>
                </pre>
                <p>
                  DIVIDE returns blank when the denominator is zero. The Studio preview uses the
                  generated sample targets above.
                </p>
              </div>
            </section>
          )}
          {module === 'customer-trends' && (
            <section className="panel">
              <h3>SQL query explorer</h3>
              <p>Illustrative queries for an example schema.</p>
              <label className="lab-label">
                Metric
                <select value={queryIndex} onChange={(e) => setQueryIndex(Number(e.target.value))}>
                  {sqlExamples.map(([name], index) => (
                    <option key={name} value={index}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
              <pre className="clone-command" tabIndex={0}>
                <code>{sqlExamples[queryIndex][1]}</code>
              </pre>
            </section>
          )}
          <section className="panel">
            <h3>Interpretation and data source</h3>
            <p>
              {isFinance
                ? 'Compare inflows and outflows in matching periods. A category filter changes the scope of the displayed balance.'
                : isChurn
                  ? 'Compare churn shares across similarly sized groups. Churn and risk here are synthetic labels for descriptive analysis.'
                  : isSales
                    ? 'Use comparable time periods and reporting grain before comparing targets. Select a customer or product to inspect underlying sample rows.'
                    : 'Compare order frequency and repeat purchasing alongside revenue. Each metric is recomputed from the selected sample rows.'}
            </p>
            <p>
              All Studio values and CSV exports are generated for this demonstration. The case study
              explains the original project and available repository materials.
            </p>
            <Link className="back-link" href={`/projects/${meta.project}`}>
              Read the case study <ArrowUpRight size={15} />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
