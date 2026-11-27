import type { StudioModule } from './projects';

export const studioModules = [
  {
    id: 'customer-trends',
    name: 'Customer Trends',
    project: 'customer-trend-analysis',
    description: 'Order behavior, product categories, and repeat purchasing.',
  },
  {
    id: 'sales-management',
    name: 'Sales Management',
    project: 'sales-management-dashboard',
    description: 'Revenue, target comparison, and customer and product drill-through.',
  },
  {
    id: 'customer-churn',
    name: 'Customer Churn',
    project: 'customer-churn-analysis',
    description: 'Churn and retention by customer segment and risk category.',
  },
  {
    id: 'finance',
    name: 'Personal Finance',
    project: 'intellispend',
    description: 'Income, expenses, and spending categories over time.',
  },
] as const;
export type Row = {
  date: string;
  category: string;
  segment: string;
  product: string;
  customer: string;
  value: number;
  target: number;
  outcome: 'Sale' | 'Retained' | 'Churned' | 'Income' | 'Expense';
};

const catalog = {
  'customer-trends': {
    categories: ['Apparel', 'Home', 'Electronics', 'Outdoors'],
    segments: ['New', 'Returning', 'Loyal'],
    products: ['Carry bag', 'Desk kit', 'Headphones', 'Trail bottle', 'Everyday tee', 'Home lamp'],
  },
  'sales-management': {
    categories: ['Equipment', 'Accessories', 'Services'],
    segments: ['Consumer', 'Small Business', 'Enterprise'],
    products: ['Studio kit', 'Travel kit', 'Onboarding', 'Care plan', 'Power module', 'Desk mount'],
  },
  'customer-churn': {
    categories: ['Low risk', 'Medium risk', 'High risk'],
    segments: ['Monthly', 'Annual', 'Multi-year'],
    products: ['Basic', 'Pro', 'Plus'],
  },
  finance: {
    categories: ['Salary', 'Housing', 'Food', 'Transport', 'Subscriptions', 'Other'],
    segments: ['Income', 'Expense'],
    products: ['Deposit', 'Rent', 'Groceries', 'Transit', 'Membership', 'Other'],
  },
};
export function sampleRows(module: StudioModule): Row[] {
  const config = catalog[module];
  return Array.from({ length: 144 }, (_, i) => {
    const month = Math.floor(i / 6);
    const year = 2025 + Math.floor(month / 12);
    const monthNumber = String((month % 12) + 1).padStart(2, '0');
    const date = `${year}-${monthNumber}-${String((i % 6) * 4 + 2).padStart(2, '0')}`;
    const n = (i * 137 + (month + 3) * 47) % 197;
    const category =
      config.categories[module === 'finance' ? i % 6 : (i + month) % config.categories.length];
    const segment = config.segments[(i * 2 + Math.floor(month / 2)) % config.segments.length];
    const product =
      config.products[module === 'finance' ? i % 6 : (i * 5 + month) % config.products.length];
    if (module === 'finance') {
      const amounts = [
        3200 + month * 22,
        1120,
        210 + n,
        90 + Math.floor(n / 2),
        42,
        115 + Math.floor(n / 3),
      ];
      const income = i % 6 === 0;
      return {
        date,
        category,
        segment: income ? 'Income' : 'Expense',
        product,
        customer: 'Sample ledger',
        value: amounts[i % 6],
        target: 0,
        outcome: income ? 'Income' : 'Expense',
      };
    }
    if (module === 'customer-churn') {
      const risk = category === 'High risk' ? 45 : category === 'Medium risk' ? 22 : 8;
      return {
        date,
        category,
        segment,
        product,
        customer: `Customer ${i + 1}`,
        value: 1,
        target: 0,
        outcome: n % 100 < risk ? 'Churned' : 'Retained',
      };
    }
    const value =
      module === 'sales-management' ? 240 + n * 11 + (month % 6) * 170 : 28 + n + (month % 4) * 17;
    return {
      date,
      category,
      segment,
      product,
      customer:
        module === 'customer-trends' && i % 7 === 0
          ? `Guest ${i + 1}`
          : `Customer ${((i * 7 + Math.floor(month / 3)) % 38) + 1}`,
      value,
      target: module === 'sales-management' ? 1200 + (month % 5) * 180 : 0,
      outcome: 'Sale',
    };
  });
}
export function filterRows(
  rows: readonly Row[],
  filters: {
    from: string;
    to: string;
    category: string;
    segment: string;
    drill: string;
    outcome: string;
  },
) {
  return rows.filter(
    (row) =>
      (!filters.from || row.date.slice(0, 7) >= filters.from) &&
      (!filters.to || row.date.slice(0, 7) <= filters.to) &&
      (!filters.category || row.category === filters.category) &&
      (!filters.segment || row.segment === filters.segment) &&
      (!filters.drill || row.product === filters.drill || row.customer === filters.drill) &&
      (!filters.outcome || row.outcome === filters.outcome),
  );
}
const percent = (value: number, total: number) => (total > 0 ? (value / total) * 100 : 0);
export function aggregate(
  rows: readonly Row[],
  key: 'category' | 'segment' | 'date' | 'product' | 'customer' | 'outcome',
) {
  const groups = new Map<
    string,
    {
      name: string;
      value: number;
      income: number;
      expenses: number;
      target: number;
      churned: number;
      retained: number;
      count: number;
    }
  >();
  for (const row of rows) {
    const name = key === 'date' ? row.date.slice(0, 7) : row[key];
    const current = groups.get(name) ?? {
      name,
      value: 0,
      income: 0,
      expenses: 0,
      target: 0,
      churned: 0,
      retained: 0,
      count: 0,
    };
    current.value += row.value;
    current.target += row.target;
    current.count++;
    if (row.outcome === 'Income') current.income += row.value;
    if (row.outcome === 'Expense') current.expenses += row.value;
    if (row.outcome === 'Churned') current.churned++;
    if (row.outcome === 'Retained') current.retained++;
    groups.set(name, current);
  }
  return Array.from(groups.values());
}
export function metrics(rows: readonly Row[], module: StudioModule) {
  const amount = rows.reduce((sum, row) => sum + row.value, 0);
  const unique = aggregate(rows, 'customer');
  const repeat = unique.filter((entry) => entry.count > 1).length;
  const income = rows.filter((row) => row.outcome === 'Income').reduce((sum, row) => sum + row.value, 0);
  const expense = rows
    .filter((row) => row.outcome === 'Expense')
    .reduce((sum, row) => sum + row.value, 0);
  const churned = rows.filter((row) => row.outcome === 'Churned').length;
  const budget = rows.reduce((sum, row) => sum + row.target, 0);
  return module === 'finance'
    ? [
        { label: 'Income', value: income, format: 'money' },
        { label: 'Expenses', value: expense, format: 'money' },
        { label: 'Net balance', value: income - expense, format: 'money' },
        { label: 'Transactions', value: rows.length, format: 'number' },
      ]
    : module === 'customer-churn'
      ? [
          { label: 'Customers', value: rows.length, format: 'number' },
          { label: 'Churn rate', value: percent(churned, rows.length), format: 'percent' },
          {
            label: 'Retention rate',
            value: percent(rows.length - churned, rows.length),
            format: 'percent',
          },
          { label: 'Churned customers', value: churned, format: 'number' },
        ]
      : module === 'sales-management'
        ? [
            { label: 'Sales revenue', value: amount, format: 'money' },
            { label: 'Sales target', value: budget, format: 'money' },
            { label: 'Target attainment', value: percent(amount, budget), format: 'percent' },
            { label: 'Orders', value: rows.length, format: 'number' },
          ]
        : [
            { label: 'Revenue', value: amount, format: 'money' },
            {
              label: 'Average order value',
              value: rows.length ? amount / rows.length : 0,
              format: 'money',
            },
            {
              label: 'Orders per customer',
              value: unique.length ? rows.length / unique.length : 0,
              format: 'decimal',
            },
            { label: 'Repeat customer rate', value: percent(repeat, unique.length), format: 'percent' },
          ];
}
export function rowsToCSV(rows: readonly Row[]) {
  const fields = [
    'date',
    'category',
    'segment',
    'product',
    'customer',
    'value',
    'target',
    'outcome',
  ] as const;
  return [
    fields.join(','),
    ...rows.map((row) =>
      fields.map((field) => `"${String(row[field]).replaceAll('"', '""')}"`).join(','),
    ),
  ].join('\r\n');
}
