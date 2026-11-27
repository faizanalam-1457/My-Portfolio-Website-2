'use client';
import { useState } from 'react';
import { Pencil, Trash2, RotateCcw } from 'lucide-react';
type Entry = { id: number; label: string; amount: number; kind: 'Income' | 'Expense'; category: string };
const original: Entry[] = [
  { id: 1, label: 'Sample salary', amount: 3100, kind: 'Income', category: 'Work' },
  { id: 2, label: 'Sample rent', amount: 1120, kind: 'Expense', category: 'Housing' },
  { id: 3, label: 'Sample groceries', amount: 183.35, kind: 'Expense', category: 'Food' },
];
const blank = { label: '', amount: '', kind: 'Expense' as Entry['kind'], category: 'Other' };
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export function ExpenseSandbox() {
  const [rows, setRows] = useState(original);
  const [entry, setEntry] = useState(blank);
  const [editing, setEditing] = useState<number>();
  const [notice, setNotice] = useState('');
  const sum = (kind: Entry['kind']) =>
    rows
      .filter((row) => row.kind === kind)
      .reduce((total, row) => total + Math.round(row.amount * 100), 0) / 100;
  function reset() {
    setRows(original);
    setEntry(blank);
    setEditing(undefined);
    setNotice('Original sample transactions restored.');
  }
  return (
    <div className="panel expense-sandbox">
      <p className="eyebrow">
        <span />
        Fictional transactions · in-memory sandbox
      </p>
      <h2>Transaction workspace</h2>
      <dl className="github-totals">
        <div>
          <dt>Income</dt>
          <dd>{money.format(sum('Income'))}</dd>
        </div>
        <div>
          <dt>Expenses</dt>
          <dd>{money.format(sum('Expense'))}</dd>
        </div>
        <div>
          <dt>Balance</dt>
          <dd>{money.format(sum('Income') - sum('Expense'))}</dd>
        </div>
      </dl>
      <form
        className="form-grid"
        onSubmit={(e) => {
          e.preventDefault();
          const amount = Number(entry.amount);
          if (!entry.label.trim() || !Number.isFinite(amount) || amount <= 0 || amount > 100000) {
            setNotice('Enter a name and an amount between 0.01 and 100,000.');
            return;
          }
          const row = {
            ...entry,
            label: entry.label.trim(),
            amount: Math.round(amount * 100) / 100,
            id: editing ?? Math.max(0, ...rows.map((item) => item.id)) + 1,
          };
          setRows((old) =>
            editing ? old.map((item) => (item.id === editing ? row : item)) : [...old, row],
          );
          setNotice(editing ? 'Sample transaction updated.' : 'Sample transaction added.');
          setEditing(undefined);
          setEntry(blank);
        }}
      >
        <label className="form-field">
          Transaction name
          <input
            required
            maxLength={55}
            value={entry.label}
            onChange={(e) => setEntry({ ...entry, label: e.target.value })}
          />
        </label>
        <label className="form-field">
          Amount
          <input
            required
            type="number"
            min=".01"
            max="100000"
            step=".01"
            value={entry.amount}
            onChange={(e) => setEntry({ ...entry, amount: e.target.value })}
          />
        </label>
        <label className="form-field">
          Transaction type
          <select
            value={entry.kind}
            onChange={(e) => setEntry({ ...entry, kind: e.target.value as Entry['kind'] })}
          >
            <option>Income</option>
            <option>Expense</option>
          </select>
        </label>
        <label className="form-field">
          Category
          <select
            value={entry.category}
            onChange={(e) => setEntry({ ...entry, category: e.target.value })}
          >
            {['Work', 'Housing', 'Food', 'Transport', 'Other'].map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <div className="actions wide">
          <button className="button primary">
            {editing ? 'Update sample transaction' : 'Add sample transaction'}
          </button>
          {editing && (
            <button
              className="button secondary"
              type="button"
              onClick={() => {
                setEditing(undefined);
                setEntry(blank);
              }}
            >
              Cancel edit
            </button>
          )}
          <button type="button" className="button secondary" onClick={reset}>
            <RotateCcw size={16} /> Reset samples
          </button>
        </div>
      </form>
      <p role="status">{notice}</p>
      <div className="studio-table-scroll" tabIndex={0}>
        <table>
          <caption>Sample ledger</caption>
          <thead>
            <tr>
              {['Name', 'Type', 'Category', 'Amount', 'Actions'].map((name) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <th scope="row">{row.label}</th>
                <td>{row.kind}</td>
                <td>{row.category}</td>
                <td>{money.format(row.amount)}</td>
                <td>
                  <div className="actions">
                    <button
                      className="icon-button"
                      aria-label={`Edit ${row.label}`}
                      onClick={() => {
                        setEditing(row.id);
                        setEntry({ ...row, amount: String(row.amount) });
                      }}
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      className="icon-button"
                      aria-label={`Delete ${row.label}`}
                      onClick={() => {
                        setRows((old) => old.filter((item) => item.id !== row.id));
                        setNotice('Sample transaction deleted.');
                        if (editing === row.id) {
                          setEditing(undefined);
                          setEntry(blank);
                        }
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <details>
        <summary>Illustrative API and database model</summary>
        <p>
          Transaction records can store an owner ID, amount, category, direction, and date. A user
          collection holds account identifiers and password hashes. Server-side identity determines which
          records a request can access.
        </p>
        <ul>
          <li>POST /auth/login · establish a session</li>
          <li>GET /transactions · list account-scoped records</li>
          <li>POST /transactions · create a record</li>
          <li>PATCH /transactions/:id · edit a record</li>
          <li>DELETE /transactions/:id · remove a record</li>
        </ul>
      </details>
    </div>
  );
}
