import assert from 'node:assert/strict';
import { test } from 'node:test';
import { domains } from '../lib/domains';
import { projects } from '../lib/projects';
import { repositoryInfo } from '../lib/repositories';
import { resumes, recruiterRoles } from '../lib/resumes';
import { aggregate, filterRows, metrics, rowsToCSV, sampleRows } from '../lib/studio';
import { retrieve } from '../lib/assistant-knowledge';
import { sortFrames } from '../lib/algorithm';

test('all projects are uniquely routed with valid domains and conservative repository mappings', () => {
  assert.equal(new Set(projects.map((project) => project.slug)).size, projects.length);
  assert.equal(projects.length, 10);
  const ids = new Set(domains.map((domain) => domain.id));
  for (const project of projects) {
    assert.ok(project.domains.every((domain) => ids.has(domain)));
    if (project.repository) {
      const info = repositoryInfo(project.repository);
      assert.equal(info?.fork, `${info?.url}/fork`);
      assert.equal(info?.clone, `${info?.url}.git`);
    }
  }
  assert.equal(repositoryInfo('Full-Stack-Development'), null);
  assert.ok(recruiterRoles.every((role) => ids.has(role.domain)));
  assert.equal(resumes.length, 3);
});

test('studio filters, sales aggregation and CSV use the same generated records', () => {
  const raw = sampleRows('sales-management');
  assert.deepEqual(raw, sampleRows('sales-management'));
  const filtered = filterRows(raw, {
    from: '2025-01',
    to: '2025-03',
    category: '',
    segment: '',
    drill: '',
    outcome: '',
  });
  assert.equal(filtered.length, 18);
  const amount = filtered.reduce((sum, row) => sum + row.value, 0);
  assert.equal(metrics(filtered, 'sales-management')[0].value, amount);
  assert.equal(
    aggregate(filtered, 'date').reduce((sum, row) => sum + row.value, 0),
    amount,
  );
  assert.equal(rowsToCSV(filtered).split('\r\n').length, 19);
  assert.equal(metrics([], 'customer-churn')[1].value, 0);
});

test('recruiter assistant prefers relevant source projects, résumés and verified fork guidance', () => {
  assert.equal(retrieve('Which résumé should I download?', 'data')[0].href, '/resume?role=data-analyst');
  assert.equal(
    retrieve('Which résumé should I download?', 'full-stack')[0].href,
    '/resume?role=data-analyst-mern',
  );
  assert.match(
    retrieve('What experience does Faizan have with Power BI?', 'data')[0].text,
    /Customer Trend Analysis/,
  );
  assert.match(
    retrieve('How do I fork Expense Tracker Web App?', 'project')[0].text,
    /pending verification/,
  );
  assert.equal(retrieve('What is the boiling point of helium?', 'data').length, 0);
});

test('both sorting visualizations preserve input values and finish in ascending order', () => {
  const values = [8, 3, 8, 0, 4];
  for (const name of ['insertion', 'bubble'] as const) {
    const trace = sortFrames(values, name);
    assert.deepEqual(trace[0].values, values);
    assert.deepEqual(trace.at(-1)?.values, [0, 3, 4, 8, 8]);
    assert.deepEqual(values, [8, 3, 8, 0, 4]);
    assert.ok(
      trace.every((frame) => frame.active.every((index) => index >= 0 && index < values.length)),
    );
  }
});
