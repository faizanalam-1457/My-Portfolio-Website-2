import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('projects can be filtered and architecture stages explored', async ({ page }) => {
  await page.goto('/projects');
  await expect(page.getByRole('heading', { name: 'Project library' })).toBeVisible();
  await page.getByRole('button', { name: 'Computer Vision', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(2);
  await page
    .locator('.project-card')
    .filter({ hasText: 'Drowsiness Detection System' })
    .getByRole('link', { name: 'Case study', exact: true })
    .click();
  await expect(page).toHaveURL(/\/projects\/drowsiness-detection$/);
  await page.getByRole('button', { name: /Compute EAR/ }).click();
  await expect(
    page.getByText('Eye Aspect Ratio compares vertical and horizontal landmark distances.'),
  ).toBeVisible();
  await page.getByRole('button', { name: 'drowsy' }).click();
  await expect(page.getByText('Sustained closure alert', { exact: true })).toBeVisible();
});

test('command palette searches skills and navigates with the keyboard', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  await page.getByRole('textbox', { name: 'Search portfolio' }).fill('PyMuPDF');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/skills\?q=PyMuPDF$/);
  await expect(page.getByRole('searchbox', { name: 'Search technologies' })).toHaveValue('PyMuPDF');
});

test('FAQ assistant cites a source, remembers history and can clear it', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Open Ask Faizan AI' }).click();
  const chat = page.getByRole('dialog', { name: 'Ask Faizan AI' });
  await expect(chat.getByText(/Local FAQ/)).toBeVisible();
  await chat.getByRole('button', { name: 'Explain the VeriAI project.' }).click();
  await expect(chat.getByRole('link', { name: /VeriAI/ })).toHaveAttribute('href', '/projects/veriai');
  await page.reload();
  await page.getByRole('button', { name: 'Open Ask Faizan AI' }).click();
  await expect(chat.getByText(/atomic claims/)).toBeVisible();
  await chat.getByRole('button', { name: 'Clear conversation' }).click();
  await expect(chat.getByRole('button', { name: 'Explain the VeriAI project.' })).toBeVisible();
});

test('contact validates fields and reports unconfigured delivery honestly', async ({ page }) => {
  await page.goto('/contact');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText(/Name must have/)).toBeVisible();
  await page.getByLabel('Full name').fill('Jane Recruiter');
  await page.getByLabel('Email address').fill('jane@example.com');
  await page.getByLabel('Inquiry type').selectOption('AI Research Collaboration');
  await page.getByLabel('Subject').fill('Research collaboration');
  await page
    .getByLabel('Message', { exact: true })
    .fill('I would like to discuss a research collaboration.');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByText(/Form delivery is currently unconfigured/)).toBeVisible();
});

test('main mobile routes fit the viewport and expose navigation and PDF download', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.getByRole('button', { name: 'Labs', exact: true }).click();
  await page.getByRole('link', { name: /AI Lab Model behavior/ }).click();
  await expect(page.getByRole('heading', { name: 'Faizan’s AI Lab' })).toBeVisible();
  await page.getByRole('button', { name: 'Model evaluation' }).click();
  await page.getByRole('spinbutton', { name: 'True positives' }).fill('8');
  await expect(page.locator('.metric-list')).toContainText('67%');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  for (const slug of ['veriai', 'hr-policy-rag-assistant', 'drowsiness-detection']) {
    await page.goto(`/projects/${slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  }
  await page.goto('/resume');
  const response = await page.request.get('/resume.pdf');
  expect(response.headers()['content-type']).toContain('application/pdf');
  await expect(page.getByRole('link', { name: 'Download PDF' }).first()).toHaveAttribute('download', '');
});

test('home and interactive lab pass an automated WCAG A/AA scan', async ({ page }) => {
  for (const route of ['/', '/lab', '/analytics-studio']) {
    await page.goto(route);
    await expect(page.locator('h1')).toBeVisible();
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      result.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map((n) => n.target) })),
    ).toEqual([]);
  }
});

test('career selector leads to a shareable role-specific recruiter profile', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Transforming Data.');
  await page
    .getByRole('button', { name: 'Show Data Analytics and Business Intelligence visualization' })
    .click();
  await expect(
    page.getByRole('button', { name: 'Show Data Analytics and Business Intelligence visualization' }),
  ).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Preview Data Analytics and Business Intelligence' }).click();
  const card = page.locator('.career-card').filter({
    has: page.getByRole('heading', { name: 'Data Analytics and Business Intelligence', exact: true }),
  });
  await expect(card.getByRole('link', { name: 'Customer Trend Analysis' })).toBeVisible();
  await card.getByRole('link', { name: 'Explore domain' }).click();
  await expect(page).toHaveURL(/\/domains\/data-analytics$/);
  await expect(page.getByRole('link', { name: 'Download Data Analyst résumé' })).toHaveAttribute(
    'href',
    '/resumes/data-analyst.pdf',
  );
  await page.goto('/recruiter?role=business-intelligence');
  await expect(
    page.getByRole('link', { name: 'Business Intelligence Developer', exact: true }),
  ).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('link', { name: 'Customer Churn Analysis' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Download Data Analyst résumé' })).toHaveAttribute(
    'href',
    '/resumes/data-analyst.pdf',
  );
});

test('analytics filters recompute KPIs, expose details, and export a synthetic CSV', async ({
  page,
}) => {
  await page.goto('/analytics-studio');
  await page.getByRole('button', { name: 'Sales Management', exact: true }).click();
  await expect(page.getByText('144 of 144 synthetic records')).toBeVisible();
  await page.getByRole('button', { name: 'Product Analysis' }).click();
  const drill = page.getByLabel('Drill through to product');
  await drill.selectOption({ label: 'Studio kit' });
  await expect(page.getByText(/24 of 144 synthetic records/)).toBeVisible();
  await page.getByText('Chart data and source records', { exact: true }).click();
  await expect(page.getByRole('table', { name: 'Filtered synthetic rows' })).toBeVisible();
  const event = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export CSV' }).click();
  expect((await event).suggestedFilename()).toBe('synthetic-sales-management.csv');
  await page.getByRole('button', { name: 'Personal Finance' }).click();
  await expect(page.locator('.studio-kpis')).toContainText('Income');
  await expect(page.getByRole('heading', { name: 'Personal Finance', exact: true })).toBeVisible();
});

test('fork actions match verified repositories and unverified projects retain demos', async ({
  page,
}) => {
  await page.goto('/projects');
  await page.getByRole('searchbox', { name: 'Search projects' }).fill('Customer Trend');
  const card = page.locator('.project-card');
  await expect(card).toHaveCount(1);
  await expect(card.getByRole('link', { name: 'Fork repository' })).toHaveAttribute(
    'href',
    'https://github.com/faizanalam-1457/Customer-Trend-Analysis-Python-Power-BI-SQL/fork',
  );
  await card.getByRole('button', { name: 'Quick preview' }).click();
  await expect(page.getByRole('dialog', { name: 'Customer Trend Analysis' })).toBeVisible();
  await page.getByRole('button', { name: 'Close project preview' }).click();
  await page.goto('/projects/expense-tracker');
  await expect(page.getByRole('link', { name: 'Fork repository' })).toHaveCount(0);
  await page.getByLabel('Transaction name').fill('Synthetic book');
  await page.getByLabel('Amount').fill('29.95');
  await page.getByRole('button', { name: 'Add sample transaction' }).click();
  await expect(page.getByText('Sample transaction added.')).toBeVisible();
  await page.getByRole('button', { name: 'Edit Synthetic book' }).click();
  await page.getByLabel('Amount').fill('25.00');
  await page.getByRole('button', { name: 'Update sample transaction' }).click();
  await expect(page.getByRole('row', { name: /Synthetic book/ })).toContainText('$25.00');
  await page.getByRole('button', { name: 'Delete Synthetic book' }).click();
  await expect(page.getByRole('row', { name: /Synthetic book/ })).toHaveCount(0);
});

test('assistant career mode recommends a relevant résumé and all three PDFs resolve', async ({
  page,
}) => {
  await page.goto('/resume?role=data-analyst');
  await expect(page.locator('#resume-document')).toHaveAttribute('src', '/resumes/data-analyst.pdf');
  for (const file of ['ai-ml', 'data-analyst', 'data-analyst-mern']) {
    const response = await page.request.get(`/resumes/${file}.pdf`);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()['content-type']).toContain('application/pdf');
  }
  await page.getByRole('button', { name: 'Open Ask Faizan AI' }).click();
  await page.getByLabel('Career mode').selectOption('data');
  await page.getByRole('button', { name: 'Which résumé should I download?' }).click();
  await expect(page.getByRole('link', { name: /Data Analyst résumé/ })).toHaveAttribute(
    'href',
    '/resume?role=data-analyst',
  );
});
