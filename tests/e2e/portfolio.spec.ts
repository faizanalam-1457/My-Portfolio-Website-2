import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('projects can be filtered and architecture stages explored', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Hi, I’m Faizan Alam/ })).toBeVisible();
  await page.getByRole('button', { name: 'Computer Vision', exact: true }).click();
  await expect(page.locator('.project-card')).toHaveCount(1);
  await page.getByRole('link', { name: 'Case study', exact: true }).click();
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
  await expect(page).toHaveURL(/\/about\?skill=PyMuPDF#skills$/);
  await expect(page.getByRole('searchbox', { name: 'Search skills' })).toHaveValue('PyMuPDF');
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
  await page.getByRole('link', { name: 'AI Lab', exact: true }).first().click();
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
  await expect(page.getByRole('link', { name: 'Download PDF' })).toHaveAttribute('download', '');
});

test('home and interactive lab pass an automated WCAG A/AA scan', async ({ page }) => {
  for (const route of ['/', '/lab']) {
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
