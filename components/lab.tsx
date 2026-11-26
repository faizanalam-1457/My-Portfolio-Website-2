'use client';
import { useId, useState } from 'react';
import { BarChart, Bar, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { binaryMetrics, eyeAspectRatio } from '../lib/lab-math';

const modules = [
  'Hallucination detection',
  'RAG pipeline',
  'Computer vision',
  'Neural network',
  'Model evaluation',
] as const;
type Module = (typeof modules)[number];
type Claim = { text: string; label: string; evidence: string; source: string };
const claims: Claim[][] = [
  [
    {
      text: 'The lab opens at 9:00 a.m.',
      label: 'Supported',
      evidence: 'The lab is open from 9:00 a.m. to 5:00 p.m. Monday through Friday.',
      source: 'Fictional lab handbook · p. 2',
    },
    {
      text: 'Visitors can enter on Sundays.',
      label: 'Contradicted',
      evidence: 'The lab is closed to visitors on Saturdays and Sundays.',
      source: 'Fictional lab handbook · p. 2',
    },
    {
      text: 'The lab can host 45 visitors.',
      label: 'Insufficient',
      evidence: 'The handbook lists opening hours but gives no visitor capacity.',
      source: 'Fictional lab handbook · p. 2',
    },
  ],
  [
    {
      text: 'Visitor orientation begins at 10:00 a.m.',
      label: 'Conflicting',
      evidence:
        'The visitor guide says orientation starts at 10:00 a.m. The daily schedule lists 10:30 a.m.',
      source: 'Fictional visitor guide · p. 1 and schedule · p. 1',
    },
  ],
];
function Claims() {
  const [example, setExample] = useState(0);
  const [index, setIndex] = useState(0);
  const claim = claims[example][index];
  return (
    <>
      <h2>Hallucination detection sandbox</h2>
      <p>Split an illustrative answer into atomic claims and inspect the evidence for each.</p>
      <label className="lab-label">
        Example answer
        <select
          value={example}
          onChange={(e) => {
            setExample(Number(e.target.value));
            setIndex(0);
          }}
        >
          <option value={0}>Opening hours and visitor access</option>
          <option value={1}>Orientation schedule</option>
        </select>
      </label>
      <blockquote>{claims[example].map((c) => c.text).join(' ')}</blockquote>
      <div className="lab-split">
        <div className="claim-picker">
          <h3>Atomic claims</h3>
          {claims[example].map((item, i) => (
            <button
              className="chip"
              aria-pressed={index === i}
              key={item.text}
              onClick={() => setIndex(i)}
            >
              {item.text}
            </button>
          ))}
        </div>
        <div className="evidence" aria-live="polite">
          <h3>Evidence</h3>
          <p className="verdict">{claim.label}</p>
          <p>{claim.evidence}</p>
          <small>{claim.source}</small>
        </div>
      </div>
      <p className="muted">
        Verdicts compare what a claim says with what the retrieved passages support. These examples use
        preset labels.
      </p>
    </>
  );
}
const policies = [
  {
    name: 'Leave policy',
    query: 'How much annual leave can I take?',
    chunks: [
      'Full-time employees receive 18 days of annual leave.',
      'Leave requests should be submitted two weeks in advance.',
      'Sick leave is tracked separately.',
    ],
    answer: 'Full-time employees receive 18 days of annual leave per year. [1]',
    scores: [0.93, 0.46, 0.27],
  },
  {
    name: 'Remote work policy',
    query: 'How often can I work remotely?',
    chunks: [
      'Contractors follow the schedule in their agreement.',
      'Eligible employees may work remotely up to two days per week with manager approval.',
      'Remote access requires a company-managed device.',
    ],
    answer: 'Eligible employees may work remotely up to two days per week with manager approval. [2]',
    scores: [0.19, 0.91, 0.41],
  },
];
function Rag() {
  const [index, setIndex] = useState(0);
  const [retrieved, setRetrieved] = useState(false);
  const policy = policies[index];
  const best = policy.scores.indexOf(Math.max(...policy.scores));
  return (
    <>
      <h2>RAG pipeline explorer</h2>
      <p>
        Compare document chunks with a sample question. The documents and similarity values are
        illustrative.
      </p>
      <label className="lab-label">
        Fictional policy document
        <select
          value={index}
          onChange={(e) => {
            setIndex(Number(e.target.value));
            setRetrieved(false);
          }}
        >
          {policies.map((p, i) => (
            <option key={p.name} value={i}>
              {p.name}
            </option>
          ))}
        </select>
      </label>
      <blockquote>{policy.query}</blockquote>
      <ol className="rag-chunks">
        {policy.chunks.map((chunk, i) => (
          <li className={retrieved && i === best ? 'best' : ''} key={chunk}>
            <span>{chunk}</span>
            {retrieved && (
              <div>
                <meter
                  aria-label={`Illustrative similarity for chunk ${i + 1}`}
                  value={policy.scores[i]}
                  max={1}
                />{' '}
                <small>{policy.scores[i].toFixed(2)}</small>
              </div>
            )}
          </li>
        ))}
      </ol>
      <button className="button primary" onClick={() => setRetrieved(true)}>
        Retrieve context
      </button>
      {retrieved && (
        <div className="evidence result" aria-live="polite">
          <h3>Retrieved context [{best + 1}]</h3>
          <p>{policy.chunks[best]}</p>
          <h3>Example grounded response</h3>
          <p>{policy.answer}</p>
        </div>
      )}
    </>
  );
}
function Vision() {
  const [state, setState] = useState<'normal' | 'blink' | 'drowsy'>('normal');
  const [threshold, setThreshold] = useState(0.22);
  const range = state === 'normal' ? 60 : state === 'blink' ? 18 : 13;
  const frames = state === 'normal' ? 0 : state === 'blink' ? 2 : 12;
  const ratio = eyeAspectRatio(range, range, 190);
  const points = [
    [15, 60],
    [64, 60 - range / 2],
    [155, 60 - range / 2],
    [205, 60],
    [155, 60 + range / 2],
    [64, 60 + range / 2],
  ];
  const alert = ratio < threshold && frames >= 8;
  return (
    <>
      <h2>Computer vision explorer</h2>
      <p>
        Move between simulated states to see why a sustained closure triggers an alert. This is an
        educational prototype without automotive safety certification.
      </p>
      <div className="filter-row">
        {(['normal', 'blink', 'drowsy'] as const).map((s) => (
          <button className="chip" key={s} aria-pressed={state === s} onClick={() => setState(s)}>
            {s}
          </button>
        ))}
      </div>
      <div className="lab-split">
        <svg
          viewBox="0 0 220 120"
          role="img"
          aria-label="Six simulated eye landmarks"
          className="eye-diagram"
        >
          <polygon
            points={points.map((p) => p.join(',')).join(' ')}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          {points.map(([x, y], i) => (
            <circle cx={x} cy={y} r="4.5" fill="currentColor" key={i} />
          ))}
        </svg>
        <div className="evidence" aria-live="polite">
          <p className="verdict">
            EAR {ratio.toFixed(3)} · {frames} simulated frames
          </p>
          <p>{alert ? 'Sustained closure alert' : 'No sustained closure alert'}</p>
          <small>EAR averages the two vertical landmark distances and divides by eye width.</small>
        </div>
      </div>
      <label className="lab-label">
        Illustrative threshold {threshold.toFixed(2)}
        <input
          type="range"
          min=".05"
          max=".40"
          step=".01"
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
        />
      </label>
    </>
  );
}
function Neural() {
  const [width, setWidth] = useState(4);
  const [input, setInput] = useState(0.75);
  const [run, setRun] = useState(0);
  const sizes = [3, width, 2];
  const layers = sizes.map((size, i) =>
    Array.from({ length: size }, (_, j) => ({ x: 48 + i * 142, y: 105 + (j - (size - 1) / 2) * 32 })),
  );
  return (
    <>
      <h2>Neural network visualizer</h2>
      <p>
        In a dense network each neuron receives values from the previous layer. This diagram uses an
        illustrative signal and fixed weights.
      </p>
      <div className="form-grid">
        <label className="lab-label">
          Hidden neurons {width}
          <input
            type="range"
            min={2}
            max={6}
            step={1}
            value={width}
            onChange={(e) => setWidth(Number(e.target.value))}
          />
        </label>
        <label className="lab-label">
          Input strength {input.toFixed(2)}
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={input}
            onChange={(e) => setInput(Number(e.target.value))}
          />
        </label>
      </div>
      <svg
        className={`neural-diagram ${run ? 'pulse-network' : ''}`}
        key={run}
        viewBox="0 0 380 225"
        role="img"
        aria-label={`Dense network with 3 input, ${width} hidden and 2 output neurons`}
      >
        {layers
          .slice(0, -1)
          .flatMap((layer, i) =>
            layer.flatMap((from, j) =>
              layers[i + 1].map((to, k) => (
                <line
                  key={`${i}-${j}-${k}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  style={{ opacity: 0.2 + input * 0.6, animationDelay: `${i * 210}ms` }}
                />
              )),
            ),
          )}
        {layers.flat().map(({ x, y }) => (
          <circle cx={x} cy={y} r="8" key={`${x}-${y}`} />
        ))}
        {['Input', 'Hidden', 'Output'].map((name, i) => (
          <text key={name} x={48 + i * 142} y="213" textAnchor="middle">
            {name}
          </text>
        ))}
      </svg>
      <button className="button primary" onClick={() => setRun((r) => r + 1)}>
        Run signal
      </button>
      {run > 0 && (
        <p role="status">
          Illustrative outputs: {(input * 0.56).toFixed(2)} and {(input * 0.36).toFixed(2)}
        </p>
      )}
    </>
  );
}
function Evaluation() {
  const id = useId();
  const [counts, setCounts] = useState([18, 4, 3, 15]);
  const [tp, fp, fn, tn] = counts;
  const metrics = binaryMetrics(tp, fp, fn, tn);
  const labels = ['True positives', 'False positives', 'False negatives', 'True negatives'];
  const data = Object.entries(metrics).map(([name, value]) => ({
    name,
    value: Math.round(value * 100),
  }));
  const input = (i: number) => (
    <input
      id={`${id}-${i}`}
      aria-label={labels[i]}
      type="number"
      min={0}
      max={999}
      value={counts[i]}
      onChange={(e) =>
        setCounts((values) =>
          values.map((v, j) =>
            j === i ? Math.max(0, Math.min(999, Math.floor(Number(e.target.value) || 0))) : v,
          ),
        )
      }
    />
  );
  return (
    <>
      <h2>Model evaluation explorer</h2>
      <p>
        Change the counts in this illustrative binary classification dataset and observe the effect on
        each metric.
      </p>
      <div className="lab-split">
        <div className="matrix-wrap">
          <table>
            <caption>Editable confusion matrix</caption>
            <thead>
              <tr>
                <th scope="col">Actual</th>
                <th scope="col">Predicted +</th>
                <th scope="col">Predicted −</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">Positive</th>
                <td>{input(0)}</td>
                <td>{input(2)}</td>
              </tr>
              <tr>
                <th scope="row">Negative</th>
                <td>{input(1)}</td>
                <td>{input(3)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="metric-list" aria-live="polite">
          {data.map(({ name, value }) => (
            <p key={name}>
              {name} <strong>{value}%</strong>
            </p>
          ))}
        </div>
      </div>
      <div className="chart" aria-hidden="true">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="2 4" stroke="var(--line)" />
            <XAxis dataKey="name" stroke="var(--soft)" />
            <YAxis domain={[0, 100]} stroke="var(--soft)" />
            <Bar isAnimationActive={false} dataKey="value" fill="var(--violet)" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="evidence">
        <p>
          <strong>Expected Calibration Error</strong> averages the gap between confidence and observed
          accuracy across confidence bins.
        </p>
        <p>
          <strong>Brier score</strong> measures the mean squared difference between predicted
          probabilities and observed binary outcomes. Both need per-example probabilities.
        </p>
      </div>
    </>
  );
}
const demos: Record<Module, React.ComponentType> = {
  'Hallucination detection': Claims,
  'RAG pipeline': Rag,
  'Computer vision': Vision,
  'Neural network': Neural,
  'Model evaluation': Evaluation,
};
export function LabExplorer({
  initial = modules[0],
  standalone = false,
}: {
  initial?: Module;
  standalone?: boolean;
}) {
  const [active, setActive] = useState<Module>(initial);
  const Demo = demos[active];
  return (
    <>
      {!standalone && (
        <div className="filter-row lab-tabs" aria-label="Lab modules">
          {modules.map((module) => (
            <button
              className="chip"
              key={module}
              aria-pressed={active === module}
              onClick={() => setActive(module)}
            >
              {module}
            </button>
          ))}
        </div>
      )}
      <div className="panel lab-module">
        <span className="eyebrow">
          <span />
          Educational simulation
        </span>
        <Demo />
      </div>
    </>
  );
}
