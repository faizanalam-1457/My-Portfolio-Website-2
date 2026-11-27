'use client';
import { useState } from 'react';
import { useMotionLevel } from './motion-kit';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Scatter,
  ScatterChart,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { aggregate, type Row } from '../lib/studio';
import type { StudioModule } from '../lib/projects';
const colors = ['#6ee3b4', '#84bfff', '#b58aff', '#ffb685', '#f48bbc', '#91cf7a'];
const palette = {
  stroke: 'var(--studio-accent)',
  secondary: '#8ba9ff',
  text: 'var(--soft)',
  line: 'var(--line)',
};
const tooltip = {
  contentStyle: {
    background: 'var(--surface)',
    border: '1px solid var(--line)',
    borderRadius: 8,
    color: 'var(--text)',
  },
  labelStyle: { color: 'var(--text)' },
};
export function AnalyticsCharts({
  rows,
  module,
  dimension,
}: {
  rows: readonly Row[];
  module: StudioModule;
  dimension: 'category' | 'customer' | 'product';
}) {
  const [hidden, setHidden] = useState<string[]>([]);
  const motion = useMotionLevel();
  const mainSeries =
    module === 'finance' ? 'Income' : module === 'customer-churn' ? 'Retained' : 'Revenue';
  const extraSeries =
    module === 'finance'
      ? 'Expenses'
      : module === 'customer-churn'
        ? 'Churned'
        : module === 'sales-management'
          ? 'Target'
          : null;
  const trend = aggregate(rows, 'date');
  const group = aggregate(
    module === 'finance' ? rows.filter((row) => row.outcome === 'Expense') : rows,
    dimension,
  )
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);
  const composition =
    module === 'finance'
      ? aggregate(
          rows.filter((row) => row.outcome === 'Expense'),
          'category',
        )
      : module === 'customer-churn'
        ? aggregate(rows, 'outcome')
        : aggregate(rows, 'segment');
  const scatter = aggregate(rows, 'customer');
  const churn = module === 'customer-churn';
  const finance = module === 'finance';
  return (
    <div className="studio-charts">
      <figure className="panel studio-chart chart-wide">
        <figcaption>
          {finance
            ? 'Monthly income and expenses'
            : churn
              ? 'Churn and retention over time'
              : 'Revenue over time'}
        </figcaption>
        <div className="series-controls" aria-label="Trend series">
          {[mainSeries, ...(extraSeries ? [extraSeries] : [])].map((name) => (
            <button
              className="chip"
              key={name}
              type="button"
              aria-pressed={!hidden.includes(name)}
              onClick={() =>
                setHidden((list) =>
                  list.includes(name) ? list.filter((item) => item !== name) : [...list, name],
                )
              }
            >
              {name}
            </button>
          ))}
        </div>
        <div className="chart-plot" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend} margin={{ top: 8, right: 18, left: 0, bottom: 0 }}>
              <CartesianGrid stroke={palette.line} strokeDasharray="4 5" vertical={false} />
              <XAxis
                dataKey="name"
                tickFormatter={(value) => String(value).slice(2)}
                tick={{ fill: palette.text, fontSize: 11 }}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: palette.text, fontSize: 11 }}
                width={55}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip {...tooltip} />
              <Line
                type="monotone"
                name={mainSeries}
                hide={hidden.includes(mainSeries)}
                dataKey={finance ? 'income' : churn ? 'retained' : 'value'}
                stroke={palette.stroke}
                strokeWidth={2.5}
                dot={false}
                isAnimationActive={motion === 'full'}
              />
              {(finance || churn || module === 'sales-management') && (
                <Line
                  type="monotone"
                  name={extraSeries ?? ''}
                  hide={extraSeries ? hidden.includes(extraSeries) : false}
                  dataKey={finance ? 'expenses' : churn ? 'churned' : 'target'}
                  stroke={palette.secondary}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={motion === 'full'}
                />
              )}
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </figure>
      <figure className="panel studio-chart">
        <figcaption>
          {finance ? 'Expenses by category' : churn ? 'Churn vs. retention' : 'Customer segment mix'}
        </figcaption>
        <div className="chart-plot" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={composition}
                dataKey="value"
                nameKey="name"
                innerRadius="48%"
                outerRadius="71%"
                stroke="none"
                isAnimationActive={motion === 'full'}
              >
                {composition.map((entry, index) => (
                  <Cell key={entry.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltip} />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </figure>
      <figure className="panel studio-chart">
        <figcaption>
          {churn
            ? 'Churn by risk group'
            : finance
              ? 'Spending by category'
              : dimension === 'customer'
                ? 'Top customers'
                : dimension === 'product'
                  ? 'Top products'
                  : 'Performance by category'}
        </figcaption>
        <div className="chart-plot" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={group} margin={{ top: 8, right: 10, left: 0, bottom: 6 }}>
              <CartesianGrid stroke={palette.line} vertical={false} />
              <XAxis
                dataKey="name"
                tick={{ fill: palette.text, fontSize: 10 }}
                interval="preserveStartEnd"
              />
              <YAxis tick={{ fill: palette.text, fontSize: 11 }} width={52} />
              <Tooltip {...tooltip} />
              <Bar
                dataKey={churn ? 'churned' : 'value'}
                name={churn ? 'Churned' : finance ? 'Spending' : 'Revenue'}
                fill={palette.stroke}
                radius={[5, 5, 0, 0]}
                isAnimationActive={motion === 'full'}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </figure>
      {(module === 'customer-trends' || module === 'sales-management') && (
        <figure className="panel studio-chart">
          <figcaption>Order frequency vs. customer revenue</figcaption>
          <div className="chart-plot" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 8, right: 12, left: 0, bottom: 8 }}>
                <CartesianGrid stroke={palette.line} />
                <XAxis
                  type="number"
                  dataKey="count"
                  name="Orders"
                  tick={{ fill: palette.text, fontSize: 11 }}
                  allowDecimals={false}
                />
                <YAxis
                  type="number"
                  dataKey="value"
                  name="Revenue"
                  tick={{ fill: palette.text, fontSize: 11 }}
                  width={54}
                />
                <Tooltip {...tooltip} />
                <Scatter data={scatter} fill={palette.stroke} isAnimationActive={motion === 'full'} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </figure>
      )}
    </div>
  );
}
