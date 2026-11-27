'use client';
import { useState } from 'react';

const baseline = [
  { id: 1, description: 'Sample books', amount: 32 },
  { id: 2, description: 'Sample groceries', amount: 51 },
];
const methods = ['GET', 'POST', 'PUT', 'DELETE'] as const;
type Method = (typeof methods)[number];
export function RestPlayground() {
  const [method, setMethod] = useState<Method>('GET');
  const [ledger, setLedger] = useState(baseline);
  const [status, setStatus] = useState('');
  const [body, setBody] = useState<unknown>(null);
  const [target, setTarget] = useState(1);
  const path = method === 'PUT' || method === 'DELETE' ? `/transactions/${target}` : '/transactions';
  function run() {
    if (method === 'GET') {
      setStatus('200 OK');
      setBody(ledger);
      return;
    }
    const current = ledger.find((row) => row.id === target);
    if (method === 'POST') {
      const record = {
        id: Math.max(0, ...ledger.map((row) => row.id)) + 1,
        description: 'Sample transit',
        amount: 21,
      };
      setLedger([...ledger, record]);
      setStatus('201 Created');
      setBody(record);
      return;
    }
    if (!current) {
      setStatus('404 Not Found');
      setBody({ error: 'No sample transaction was found.' });
      return;
    }
    if (method === 'PUT') {
      const record = { ...current, description: 'Updated sample transaction', amount: 40 };
      setLedger(ledger.map((row) => (row.id === target ? record : row)));
      setStatus('200 OK');
      setBody(record);
      return;
    }
    setLedger(ledger.filter((row) => row.id !== target));
    setStatus('204 No Content');
    setBody(null);
  }
  return (
    <section className="panel rest-playground">
      <p className="eyebrow">
        <span />
        Simulated REST responses
      </p>
      <h2>REST API playground</h2>
      <p>
        Test common request methods on a fictional ledger. Changes stay in this component and reset when
        you leave the page.
      </p>
      <div className="filter-row" aria-label="HTTP method">
        {methods.map((item) => (
          <button
            key={item}
            className="chip"
            aria-pressed={method === item}
            onClick={() => {
              setMethod(item);
              setStatus('');
              setBody(null);
            }}
          >
            {item}
          </button>
        ))}
      </div>
      {(method === 'PUT' || method === 'DELETE') && (
        <label className="lab-label">
          Sample transaction ID
          <input
            type="number"
            min={1}
            max={9999}
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
          />
        </label>
      )}
      <pre className="clone-command" tabIndex={0}>
        <code>
          {method} {path}
        </code>
      </pre>
      <div className="actions">
        <button className="button primary" onClick={run}>
          Run sample request
        </button>
        <button
          className="button secondary"
          onClick={() => {
            setLedger(baseline);
            setStatus('');
            setBody(null);
            setTarget(1);
          }}
        >
          Reset sample API
        </button>
      </div>
      <div role="status">{status && <strong>{status}</strong>}</div>
      {body !== null && (
        <pre className="clone-command" tabIndex={0}>
          <code>{JSON.stringify(body, null, 2)}</code>
        </pre>
      )}
    </section>
  );
}
